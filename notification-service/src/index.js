require('dotenv').config();
const express = require('express');
const { startNotificationConsumer } = require('./consumer/paymentResultConsumer');

const app = express();
app.use(express.json());

// Health check
app.get('/notification/health', (req, res) => {
  res.json({ service: 'notification-service', status: 'UP' });
});

const PORT = process.env.PORT || 8086;

app.listen(PORT, async () => {
  console.log(`🔔 Notification Service running on port ${PORT}`);
  // Khởi động Kafka consumer
  await startNotificationConsumer();
});
