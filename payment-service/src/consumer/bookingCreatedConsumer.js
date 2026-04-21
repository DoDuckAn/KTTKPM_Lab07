const { consumer } = require('../config/kafka');
const { processPayment } = require('../service/paymentService');

const TOPIC_BOOKING_CREATED = 'booking-created';

/**
 * Consumer lắng nghe event BOOKING_CREATED từ Booking Service (Người 4).
 */
async function startPaymentConsumer() {
  await consumer.connect();
  console.log('✅ [PaymentConsumer] Kafka consumer connected');

  await consumer.subscribe({ topic: TOPIC_BOOKING_CREATED, fromBeginning: false });
  console.log(`👂 [PaymentConsumer] Subscribed to topic: ${TOPIC_BOOKING_CREATED}`);

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const raw = message.value.toString();
      console.log(`📨 [PaymentConsumer] Received BOOKING_CREATED: ${raw}`);

      try {
        const event = JSON.parse(raw);
        await processPayment(event);
      } catch (err) {
        console.error(`🔥 [PaymentConsumer] Failed to process message: ${err.message}`);
      }
    },
  });
}

module.exports = { startPaymentConsumer };
