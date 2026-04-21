# 📋 CONFIG GUIDE – Người 5: Payment + Notification Service

> Tìm các dòng có chú thích `<<< ĐIỀN` để biết chỗ nào cần sửa.

---

## 1. `payment-service/.env`

| Biến | Ý nghĩa | Ví dụ |
|---|---|---|
| `PORT` | Port chạy Payment Service | `8084` |
| `KAFKA_BROKER` | IP:Port của Kafka broker | `192.168.1.100:9092` |

---

## 2. `notification-service/.env`

| Biến | Ý nghĩa | Ví dụ |
|---|---|---|
| `PORT` | Port chạy Notification Service | `8086` |
| `KAFKA_BROKER` | IP:Port của Kafka broker | `192.168.1.100:9092` |

---

## 3. Kafka Topics

| Topic | Ai publish | Ai consume |
|---|---|---|
| `booking-created` | Booking Service (Người 4) | Payment Service |
| `payment-completed` | Payment Service | Notification Service |
| `booking-failed` | Payment Service | (log ra console) |

---

## 4. Format Event JSON

### BOOKING_CREATED (Người 4 publish → Người 5 nhận)
```json
{
  "bookingId": "123",
  "userId": "user-abc",
  "movieId": "movie-xyz",
  "seats": 2,
  "totalAmount": 150000
}
```

### PAYMENT_COMPLETED / BOOKING_FAILED (Người 5 publish)
```json
{
  "bookingId": "123",
  "userId": "user-abc",
  "status": "SUCCESS",
  "message": "Booking #123 thanh toan thanh cong"
}
```

---

## 5. Checklist trước khi chạy

- [ ] Kafka đang chạy tại đúng `KAFKA_BROKER`
- [ ] Đã điền `.env` cho cả 2 service
- [ ] Người 4 đang publish đúng format lên topic `booking-created`
- [ ] Chạy `npm install` trong từng thư mục trước khi `node src/index.js`
