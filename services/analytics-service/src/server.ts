import express from 'express';
import { Pool } from 'pg';

const app = express();
const PORT = process.env.PORT || 3008;
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

app.use(express.json());

app.get('/analytics/dashboard', async (_req, res) => {
  const client = await pool.connect();
  try {
    const ordersResult = await client.query(
      "SELECT COUNT(*) as total, COALESCE(SUM(total), 0) as revenue FROM orders WHERE status = 'delivered'"
    );
    const row = ordersResult.rows[0];
    res.json({
      totalOrders: parseInt(row?.total || '0', 10),
      totalRevenue: parseFloat(row?.revenue || '0'),
    });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`📊 Analytics Service running on port ${PORT}`);
});
