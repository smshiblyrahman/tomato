import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { authenticateToken } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP',
});
app.use(limiter);

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const services = {
  user: process.env.USER_SERVICE_URL || 'http://localhost:3001',
  restaurant: process.env.RESTAURANT_SERVICE_URL || 'http://localhost:3002',
  order: process.env.ORDER_SERVICE_URL || 'http://localhost:3003',
  delivery: process.env.DELIVERY_SERVICE_URL || 'http://localhost:3004',
  payment: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3005',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3006',
  search: process.env.SEARCH_SERVICE_URL || 'http://localhost:3007',
  analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3008',
};

// Public routes
app.use('/api/v1/auth', createProxyMiddleware({
  target: services.user,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/auth': '/auth' },
}));

app.use('/api/v1/restaurants/search', createProxyMiddleware({
  target: services.search,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/restaurants/search': '/search' },
}));

// Protected routes
app.use('/api/v1/users', authenticateToken, createProxyMiddleware({
  target: services.user,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/users': '/users' },
}));

// Restaurant read is public (GET); mutations can be protected by restaurant service
app.use('/api/v1/restaurants', createProxyMiddleware({
  target: services.restaurant,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/restaurants': '/restaurants' },
}));

app.use('/api/v1/orders', authenticateToken, createProxyMiddleware({
  target: services.order,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/orders': '/orders' },
}));

app.use('/api/v1/delivery', authenticateToken, createProxyMiddleware({
  target: services.delivery,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/delivery': '/delivery' },
}));

app.use('/api/v1/payments', authenticateToken, createProxyMiddleware({
  target: services.payment,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/payments': '/payments' },
}));

app.use('/api/v1/analytics', authenticateToken, createProxyMiddleware({
  target: services.analytics,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/analytics': '/analytics' },
}));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
