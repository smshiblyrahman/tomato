import express from 'express';
import { Pool } from 'pg';

const app = express();
const PORT = process.env.PORT || 3007;
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

app.use(express.json());

app.get('/search', async (req, res) => {
  const client = await pool.connect();
  try {
    const { q, cuisine, limit = '20' } = req.query;
    let query = `
      SELECT id, owner_id, name, description, phone, email, address_line1, city,
             cuisines, price_range, average_rating, total_reviews, delivery_time_min,
             delivery_time_max, minimum_order_amount, delivery_fee, is_active,
             is_accepting_orders, logo, banner_image, featured
      FROM restaurants WHERE is_active = true
    `;
    const params: unknown[] = [];
    let paramIndex = 1;
    if (q && typeof q === 'string') {
      query += ` AND (name ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
      params.push(`%${q}%`);
      paramIndex++;
    }
    if (cuisine && typeof cuisine === 'string') {
      query += ` AND cuisines::text ILIKE $${paramIndex}`;
      params.push(`%${cuisine}%`);
      paramIndex++;
    }
    query += ` ORDER BY featured DESC, average_rating DESC LIMIT $${paramIndex}`;
    params.push(limit);
    const result = await client.query(query, params);
    res.json({ restaurants: result.rows });
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Search failed' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`🔍 Search Service running on port ${PORT}`);
});
