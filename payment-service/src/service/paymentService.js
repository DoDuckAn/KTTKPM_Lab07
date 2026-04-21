const { publishPaymentResult } = require('../producer/paymentProducer');

const TOPIC_PAYMENT_COMPLETED = 'payment-completed';
const TOPIC_BOOKING_FAILED = 'booking-failed';

/**
 * Giả lập xử lý thanh toán: 80% thành công, 20% thất bại.
 * @param {object} bookingEvent - BookingCreatedEvent
 */
async function processPayment(bookingEvent) {
  const { bookingId, userId, totalAmount } = bookingEvent;

  console.log(`💳 [PaymentService] Processing payment — bookingId=${bookingId}, userId=${userId}, amount=${totalAmount}`);

  const isSuccess = Math.random() < 0.8; // 80% success

  const result = {
    bookingId,
    userId,
    status: isSuccess ? 'SUCCESS' : 'FAILED',
    message: isSuccess
      ? `Booking #${bookingId} thanh toan thanh cong`
      : `Booking #${bookingId} thanh toan that bai`,
  };

  if (isSuccess) {
    await publishPaymentResult(TOPIC_PAYMENT_COMPLETED, result);
    console.log(`✅ [PaymentService] PAYMENT_COMPLETED — bookingId=${bookingId}`);
  } else {
    await publishPaymentResult(TOPIC_BOOKING_FAILED, result);
    console.log(`❌ [PaymentService] BOOKING_FAILED — bookingId=${bookingId}`);
  }
}

module.exports = { processPayment };
