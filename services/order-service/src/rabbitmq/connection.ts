import amqp, { Connection, Channel } from 'amqplib';

let connection: Connection | null = null;
let channel: Channel | null = null;

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://tomato:tomato123@localhost:5672';

export const connectRabbitMQ = async (): Promise<void> => {
  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    await channel.assertExchange('order_events', 'topic', { durable: true });
    await channel.assertQueue('order_placed', { durable: true });
    await channel.assertQueue('order_confirmed', { durable: true });
    await channel.assertQueue('order_ready', { durable: true });
    await channel.assertQueue('order_delivered', { durable: true });
    await channel.bindQueue('order_placed', 'order_events', 'order.placed');
    await channel.bindQueue('order_confirmed', 'order_events', 'order.confirmed');
    await channel.bindQueue('order_ready', 'order_events', 'order.ready');
    await channel.bindQueue('order_delivered', 'order_events', 'order.delivered');

    console.log('✅ Connected to RabbitMQ');
  } catch (err) {
    console.error('❌ RabbitMQ connection failed:', err);
    setTimeout(connectRabbitMQ, 5000);
  }
};

export const getChannel = (): Channel => {
  if (!channel) throw new Error('RabbitMQ channel not initialized');
  return channel;
};

export const publishMessage = async (
  exchange: string,
  routingKey: string,
  message: object
): Promise<void> => {
  try {
    const ch = getChannel();
    ch.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message)),
      { persistent: true }
    );
    console.log(`📤 Published to ${exchange}/${routingKey}`);
  } catch (err) {
    console.error('Failed to publish message:', err);
    throw err;
  }
};
