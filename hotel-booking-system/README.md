# 🏨 Hotel Booking System

Hệ thống đặt phòng khách sạn trực tuyến hoàn chỉnh với Backend API và Frontend Modern.

## 🎯 Tính năng

✅ **Danh sách phòng** - Xem chi tiết các loại phòng và giá  
✅ **Modal Booking** - Form đặt phòng với validate dữ liệu  
✅ **Chọn ngày/loại phòng** - Flexible date picker và phòng options  
✅ **Tính toán giá tự động** - Hiển thị số đêm và tổng tiền  
✅ **Lịch sử đặt phòng** - Xem tất cả booking theo email  
✅ **Hủy đặt phòng** - Quản lý booking (confirm/cancel)  
✅ **Responsive Design** - Hoạt động trên mọi thiết bị

## 🛠️ Công nghệ sử dụng

**Backend:**
- Node.js + Express.js
- SQLite3 (In-memory database)
- CORS, UUID

**Frontend:**
- React 18
- CSS3 (Grid, Flexbox)
- Fetch API (RESTful)

## 📦 Cài đặt & Chạy

### 1. Clone/Extract project
```bash
cd d:\Downloads\okkk\hotel-booking-system
```

### 2. Cài đặt dependencies
```bash
npm install
cd client && npm install
cd ..
```

### 3. Chạy ứng dụng
```bash
npm run dev
```

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

## 📊 API Endpoints

### 1. Lấy danh sách phòng
```
GET /api/rooms
```
Response:
```json
[
  {
    "id": "room_001",
    "name": "Phòng Đơn Tiêu Chuẩn",
    "type": "SINGLE",
    "capacity": 1,
    "price": 50,
    "amenities": "WiFi, TV, Phòng tắm riêng"
  }
]
```

### 2. Kiểm tra phòng trống
```
GET /api/rooms/available/:roomId?checkIn=2026-05-07&checkOut=2026-05-10
```

### 3. Đặt phòng (POST)
```
POST /api/bookings
Content-Type: application/json

{
  "roomId": "room_001",
  "customerName": "Nguyễn Văn A",
  "customerEmail": "a@example.com",
  "customerPhone": "0912345678",
  "checkInDate": "2026-05-07T14:00:00",
  "checkOutDate": "2026-05-10T11:00:00",
  "numberOfGuests": 1,
  "specialRequests": "Phòng tầng cao"
}
```

Response:
```json
{
  "id": "uuid",
  "roomId": "room_001",
  "customerName": "Nguyễn Văn A",
  "nights": 3,
  "totalPrice": 150,
  "status": "CONFIRMED"
}
```

### 4. Lấy lịch sử đặt phòng
```
GET /api/bookings?email=a@example.com
```

### 5. Hủy đặt phòng
```
PUT /api/bookings/:bookingId/cancel
```

### 6. Xác nhận đặt phòng
```
PUT /api/bookings/:bookingId/confirm
```

## 📝 Cấu trúc Project

```
hotel-booking-system/
├── server.js                          # Backend Express server
├── package.json                       # Root dependencies
├── README.md
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js                    # Component chính
    │   ├── styles.css                # Styling global
    │   ├── index.js
    │   └── components/
    │       ├── RoomList.js           # Danh sách phòng
    │       ├── BookingModal.js       # Modal đặt phòng
    │       └── BookingHistory.js     # Lịch sử booking
    └── package.json
```

## 🎨 Giao diện chính

### 1. **Trang chủ**
- Hiển thị 4 loại phòng có sẵn
- Thông tin giá, tiện ích, sức chứa
- Nút "Đặt phòng"

### 2. **Modal Booking**
- Form nhập thông tin khách hàng (tên, email, SĐT)
- Chọn ngày nhận/trả phòng
- Chọn số lượng khách
- Thêm yêu cầu đặc biệt (optional)
- Tính toán tự động giá tiền
- Validate dữ liệu

### 3. **Lịch sử Booking**
- Tìm kiếm theo email
- Xem chi tiết từng booking
- Trạng thái: ✓ Xác nhận, ⏳ Chờ xác nhận, ✕ Đã hủy
- Tổng tiền, số đêm, số khách

## ✨ Tính năng đặc biệt

✓ **Auto Calculate** - Tính số đêm và tổng tiền tự động  
✓ **Form Validation** - Kiểm tra tất cả trường nhập liệu  
✓ **Email Search** - Tìm booking theo email khách hàng  
✓ **Status Management** - Quản lý trạng thái booking  
✓ **Responsive UI** - Mobile-first design  
✓ **Modern Styling** - Gradient colors, smooth animations  

## 🚀 Mở rộng thêm

- [ ] Tích hợp thanh toán (Stripe, PayPal)
- [ ] Email notification khi booking
- [ ] Admin dashboard quản lý phòng
- [ ] Review & rating
- [ ] Loyalty program (points, discounts)
- [ ] Multi-language support
- [ ] Real database (PostgreSQL, MongoDB)
- [ ] Authentication (Login/Register)
- [ ] Calendar view cho available dates
- [ ] Export booking to PDF

## 🎓 Học tập

Dự án này demo các khái niệm:
- RESTful API design
- Modal component pattern
- Form validation
- Data calculation
- State management (React)
- CSS Grid & Flexbox
- Responsive design

---

**Status**: ✅ Hoàn thành  
**Thời gian**: ~45 phút  
**Độ khó**: Trung bình
