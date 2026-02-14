import express from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 3001;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

app.use(express.json());

app.post('/auth/register', async (req, res) => {
  const client = await pool.connect();
  try {
    const { email, phone, password, firstName, lastName, role } = req.body;
    if (!email || !phone || !password || !firstName || !lastName) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    const exists = await client.query(
      'SELECT id FROM users WHERE email = $1 OR phone = $2',
      [email, phone]
    );
    if (exists.rows.length > 0) {
      res.status(409).json({ error: 'User already exists' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await client.query(
      `INSERT INTO users (email, phone, password_hash, first_name, last_name, role)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, email, phone, first_name, last_name, role, created_at`,
      [email, phone, passwordHash, firstName, lastName, role || 'customer']
    );
    const user = result.rows[0];

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Registration failed' });
  } finally {
    client.release();
  }
});

app.post('/auth/login', async (req, res) => {
  const client = await pool.connect();
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const result = await client.query(
      `SELECT id, email, phone, password_hash, first_name, last_name, role, is_active
       FROM users WHERE email = $1`,
      [email]
    );
    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const user = result.rows[0];
    if (!user.is_active) {
      res.status(403).json({ error: 'Account is deactivated' });
      return;
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  } finally {
    client.release();
  }
});

app.get('/users/:id', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const result = await client.query(
      `SELECT id, email, phone, first_name, last_name, role, profile_image, created_at
       FROM users WHERE id = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error('Get user error:', err);
    res.status(500).json({ error: 'Failed to fetch user' });
  } finally {
    client.release();
  }
});

app.post('/users/:id/addresses', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { label, addressLine1, addressLine2, city, state, postalCode, latitude, longitude } = req.body;
    const result = await client.query(
      `INSERT INTO addresses (user_id, label, address_line1, address_line2, city, state, postal_code, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [id, label || 'home', addressLine1, addressLine2 || null, city, state, postalCode, latitude, longitude]
    );
    res.status(201).json({ address: result.rows[0] });
  } catch (err) {
    console.error('Add address error:', err);
    res.status(500).json({ error: 'Failed to add address' });
  } finally {
    client.release();
  }
});

app.get('/users/:id/addresses', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const result = await client.query('SELECT * FROM addresses WHERE user_id = $1', [id]);
    res.json({ addresses: result.rows });
  } catch (err) {
    console.error('Get addresses error:', err);
    res.status(500).json({ error: 'Failed to fetch addresses' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`👤 User Service running on port ${PORT}`);
});
