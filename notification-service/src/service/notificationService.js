/**
 * Notification Service – xử lý thông báo cho user.
 * Hiện tại log ra console, có thể mở rộng gửi email/SMS sau.
 */

/**
 * Thông báo đặt vé thành công.
 * @param {object} event - PaymentResultEvent { bookingId, userId, status, message }
 */
function notifySuccess(event) {
  const { bookingId, userId } = event;
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log(`║  🎉 THÔNG BÁO ĐẶT VÉ THÀNH CÔNG             ║`);
  console.log(`║  User ${userId} đã đặt đơn #${bookingId} thành công! ║`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('');
}

/**
 * Thông báo đặt vé thất bại.
 * @param {object} event - PaymentResultEvent { bookingId, userId, status, message }
 */
function notifyFailed(event) {
  const { bookingId, userId } = event;
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log(`║  ❌ THÔNG BÁO ĐẶT VÉ THẤT BẠI              ║`);
  console.log(`║  User ${userId} - Đơn #${bookingId} thanh toán thất bại. ║`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('');
}

module.exports = { notifySuccess, notifyFailed };
