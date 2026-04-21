require('dotenv').config();
const express = require('express');
const { startPaymentConsumer } = require('./consumer/bookingCreatedConsumer');
const { processPayment } = require('./service/paymentService');

const app = express();
app.use(express.json());

// Health check
app.get('/payment/health', (req, res) => {
  res.json({ service: 'payment-service', status: 'UP' });
});

/**
 * [Demo / Test only] Trigger xử lý payment trực tiếp qua REST,
 * không cần chờ Kafka event từ Booking Service (Người 4).
 * Body: { bookingId, userId, movieId, seats, totalAmount }
 */
app.post('/payment/test/trigger', async (req, res) => {
  const event = req.body;
  if (!event.bookingId || !event.userId) {
    return res.status(400).json({ error: 'bookingId và userId là bắt buộc' });
  }
  try {
    await processPayment(event);
    res.json({ message: `Đã xử lý payment cho bookingId=${event.bookingId}, xem log console để biết kết quả` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 8084;

app.listen(PORT, async () => {
  console.log(`💳 Payment Service running on port ${PORT}`);
  // Khởi động Kafka consumer
  await startPaymentConsumer();
});
