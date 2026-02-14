import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { Pool } from 'pg';
import { connectRabbitMQ, publishMessage } from './rabbitmq/connection.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.ALLOWED_ORIGINS?.split(',') || '*', credentials: true },
});

const PORT = process.env.PORT || 3003;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

connectRabbitMQ();
app.use(express.json());

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('join_order', (orderId: string) => {
    socket.join(`order:${orderId}`);
  });
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

function generateOrderNumber(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
}

app.post('/orders', async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const { userId, restaurantId, deliveryAddressId, items, paymentMethod, specialInstructions } = req.body;
    if (!userId || !restaurantId || !deliveryAddressId || !items?.length || !paymentMethod) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    let subtotal = 0;
    for (const item of items) {
      subtotal += Number(item.unitPrice) * Number(item.quantity);
    }
    const deliveryFee = 5;
    const tax = subtotal * 0.18;
    const total = subtotal + deliveryFee + tax;
    const orderNumber = generateOrderNumber();

    const orderResult = await client.query(
      `INSERT INTO orders (
        order_number, user_id, restaurant_id, delivery_address_id,
        status, subtotal, delivery_fee, tax, total, payment_method, special_instructions
      ) VALUES ($1, $2, $3, $4, 'placed', $5, $6, $7, $8, $9, $10)
      RETURNING *`,
      [orderNumber, userId, restaurantId, deliveryAddressId, subtotal, deliveryFee, tax, total, paymentMethod, specialInstructions || null]
    );
    const order = orderResult.rows[0];

    for (const item of items) {
      const totalPrice = Number(item.unitPrice) * Number(item.quantity);
      await client.query(
        `INSERT INTO order_items (order_id, item_id, item_name, quantity, unit_price, total_price)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [order.id, item.itemId, item.itemName, item.quantity, item.unitPrice, totalPrice]
      );
    }

    await client.query(
      'INSERT INTO order_status_history (order_id, status, notes) VALUES ($1, $2, $3)',
      [order.id, 'placed', 'Order placed by customer']
    );
    await client.query('COMMIT');

    await publishMessage('order_events', 'order.placed', {
      orderId: order.id,
      orderNumber: order.order_number,
      userId,
      restaurantId,
      total,
      timestamp: new Date().toISOString(),
    });

    io.to(`order:${order.id}`).emit('order:updated', { orderId: order.id, status: 'placed' });

    res.status(201).json({
      message: 'Order placed successfully',
      order: { id: order.id, orderNumber: order.order_number, status: order.status, total: order.total },
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('Order creation error:', err);
    res.status(500).json({ error: 'Failed to create order' });
  } finally {
    client.release();
  }
});

app.patch('/orders/:id/status', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const result = await client.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    const order = result.rows[0];
    await client.query(
      'INSERT INTO order_status_history (order_id, status, notes) VALUES ($1, $2, $3)',
      [id, status, notes || null]
    );
    await publishMessage('order_events', `order.${status}`, {
      orderId: order.id,
      orderNumber: order.order_number,
      status,
      timestamp: new Date().toISOString(),
    });
    io.emit('order:updated', { orderId: order.id, status });
    res.json({ order });
  } catch (err) {
    console.error('Status update error:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  } finally {
    client.release();
  }
});

app.get('/orders/:id', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const orderResult = await client.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (orderResult.rows.length === 0) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    const order = orderResult.rows[0];
    const itemsResult = await client.query('SELECT * FROM order_items WHERE order_id = $1', [id]);
    res.json({ order: { ...order, items: itemsResult.rows } });
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ error: 'Failed to fetch order' });
  } finally {
    client.release();
  }
});

app.get('/orders/user/:userId', async (req, res) => {
  const client = await pool.connect();
  try {
    const { userId } = req.params;
    const { status, limit = '20', offset = '0' } = req.query;
    let query = 'SELECT * FROM orders WHERE user_id = $1';
    const params: unknown[] = [userId];
    if (status) {
      query += ' AND status = $2';
      params.push(status);
    }
    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);
    const result = await client.query(query, params);
    res.json({ orders: result.rows });
  } catch (err) {
    console.error('Get user orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  } finally {
    client.release();
  }
});

server.listen(PORT, () => {
  console.log(`📦 Order Service running on port ${PORT}`);
});

export { io };
