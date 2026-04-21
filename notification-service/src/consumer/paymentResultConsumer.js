const { notifySuccess, notifyFailed } = require('../service/notificationService');
const { consumer } = require('../config/kafka');

const TOPIC_PAYMENT_COMPLETED = 'payment-completed';
const TOPIC_BOOKING_FAILED = 'booking-failed';

/**
 * Consumer lắng nghe:
 *  - PAYMENT_COMPLETED → thông báo đặt vé thành công
 *  - BOOKING_FAILED    → thông báo đặt vé thất bại
 */
async function startNotificationConsumer() {
  await consumer.connect();
  console.log('✅ [NotificationConsumer] Kafka consumer connected');

  await consumer.subscribe({ topic: TOPIC_PAYMENT_COMPLETED, fromBeginning: false });
  await consumer.subscribe({ topic: TOPIC_BOOKING_FAILED, fromBeginning: false });
  console.log(`👂 [NotificationConsumer] Subscribed to topics: ${TOPIC_PAYMENT_COMPLETED}, ${TOPIC_BOOKING_FAILED}`);

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const raw = message.value.toString();
      console.log(`📨 [NotificationConsumer] Received from [${topic}]: ${raw}`);

      try {
        const event = JSON.parse(raw);

        if (topic === TOPIC_PAYMENT_COMPLETED) {
          notifySuccess(event);
        } else if (topic === TOPIC_BOOKING_FAILED) {
          notifyFailed(event);
        }
      } catch (err) {
        console.error(`🔥 [NotificationConsumer] Failed to process message: ${err.message}`);
      }
    },
  });
}

module.exports = { startNotificationConsumer };
