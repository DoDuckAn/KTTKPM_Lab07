const { producer } = require('../config/kafka');

let isConnected = false;

async function getProducer() {
  if (!isConnected) {
    await producer.connect();
    isConnected = true;
    console.log('✅ [PaymentProducer] Kafka producer connected');
  }
  return producer;
}

/**
 * Publish kết quả thanh toán.
 * @param {string} topic  - 'payment-completed' hoặc 'booking-failed'
 * @param {object} payload
 */
async function publishPaymentResult(topic, payload) {
  const p = await getProducer();
  await p.send({
    topic,
    messages: [
      {
        key: payload.bookingId,
        value: JSON.stringify(payload),
      },
    ],
  });
  console.log(`📤 [PaymentProducer] Published to [${topic}]:`, payload);
}

module.exports = { publishPaymentResult };
