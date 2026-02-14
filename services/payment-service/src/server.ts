import express from 'express';
import { Pool } from 'pg';

const app = express();
const PORT = process.env.PORT || 3005;
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

app.use(express.json());

app.post('/payments/create', async (req, res) => {
  const client = await pool.connect();
  try {
    const { orderId, userId, amount, paymentMethod } = req.body;
    const result = await client.query(
      `INSERT INTO transactions (order_id, user_id, amount, payment_method, status)
       VALUES ($1, $2, $3, $4, 'completed') RETURNING *`,
      [orderId, userId, amount, paymentMethod || 'cod']
    );
    res.status(201).json({ transaction: result.rows[0] });
  } catch (err) {
    console.error('Create payment error:', err);
    res.status(500).json({ error: 'Payment failed' });
  } finally {
    client.release();
  }
});

app.get('/payments/order/:orderId', async (req, res) => {
  const client = await pool.connect();
  try {
    const { orderId } = req.params;
    const result = await client.query('SELECT * FROM transactions WHERE order_id = $1', [orderId]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Transaction not found' });
      return;
    }
    res.json({ transaction: result.rows[0] });
  } catch (err) {
    console.error('Get transaction error:', err);
    res.status(500).json({ error: 'Failed to fetch transaction' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`💳 Payment Service running on port ${PORT}`);
});
