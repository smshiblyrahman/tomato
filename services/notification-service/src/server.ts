import express from 'express';

const app = express();
const PORT = process.env.PORT || 3006;

app.use(express.json());

app.post('/notifications/send', (req, res) => {
  const { userId, type, title, message } = req.body;
  console.log('Notification:', { userId, type, title, message });
  res.status(202).json({ message: 'Notification queued' });
});

app.listen(PORT, () => {
  console.log(`🔔 Notification Service running on port ${PORT}`);
});
