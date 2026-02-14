import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { Pool } from 'pg';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.ALLOWED_ORIGINS?.split(',') || '*', credentials: true },
});

const PORT = process.env.PORT || 3004;
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

app.use(express.json());

io.on('connection', (socket) => {
  socket.on('rider:location_update', async (data: { riderId: string; orderId?: string; latitude: number; longitude: number }) => {
    try {
      const { riderId, orderId, latitude, longitude } = data;
      await pool.query(
        'UPDATE riders SET current_latitude = $1, current_longitude = $2 WHERE id = $3',
        [latitude, longitude, riderId]
      );
      if (orderId) {
        io.to(`order:${orderId}`).emit('tracking:update', {
          orderId,
          location: { latitude, longitude },
          timestamp: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.error('Location update error:', err);
    }
  });
  socket.on('join_order', (orderId: string) => socket.join(`order:${orderId}`));
});

app.get('/delivery/riders/nearby', async (_req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT id, user_id, vehicle_type, current_latitude, current_longitude, is_online, is_available, rating FROM riders WHERE is_online = true AND is_available = true'
    );
    res.json({ riders: result.rows });
  } catch (err) {
    console.error('Get riders error:', err);
    res.status(500).json({ error: 'Failed to fetch riders' });
  } finally {
    client.release();
  }
});

server.listen(PORT, () => {
  console.log(`🚴 Delivery Service running on port ${PORT}`);
});
