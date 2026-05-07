# ⚕️ Doctor Appointment Management System

Hệ thống quản lý lịch khám bác sĩ toàn diện cho phòng khám/bệnh viện.

## 🎯 Tính năng

✅ **Danh sách lịch khám** - Xem toàn bộ lịch khám bệnh nhân  
✅ **Lọc & tìm kiếm** - Theo bác sĩ, trạng thái, ngày khám  
✅ **Modal popup** - Xem chi tiết và cập nhật lịch khám  
✅ **Xác nhận lịch** - Bác sĩ xác nhận lịch khám  
✅ **Từ chối/Hủy** - Từ chối lịch khám với lý do  
✅ **Hoàn tất khám** - Ghi kết quả và hoàn tất khám  
✅ **Thống kê** - Dashboard hiển thị số liệu  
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
cd d:\Downloads\okkk\doctor-appointment-system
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

### 1. Lấy danh sách bác sĩ
```
GET /api/doctors
```

### 2. Lấy danh sách lịch khám (với filter)
```
GET /api/appointments?doctorId=&status=PENDING&date=2026-05-08
```

Response:
```json
[
  {
    "id": "uuid",
    "employeeName": "Nguyễn Văn A",
    "employeeEmail": "a@company.com",
    "department": "IT",
    "doctorName": "Dr. Trần Minh Hạnh",
    "specialization": "Nha khoa",
    "appointmentDate": "2026-05-08",
    "appointmentTime": "09:00",
    "reason": "Khám tổng quát",
    "status": "PENDING",
    "notes": null
  }
]
```

### 3. Lấy chi tiết lịch khám
```
GET /api/appointments/:appointmentId
```

### 4. Xác nhận lịch khám
```
PUT /api/appointments/:appointmentId/confirm
Content-Type: application/json

{
  "notes": "Bệnh nhân chuẩn bị từ 7h sáng..."
}
```

### 5. Từ chối lịch khám
```
PUT /api/appointments/:appointmentId/reject
Content-Type: application/json

{
  "reason": "Bác sĩ đã lên lịch khác"
}
```

### 6. Hoàn tất lịch khám
```
PUT /api/appointments/:appointmentId/complete
Content-Type: application/json

{
  "notes": "Bệnh nhân khỏe mạnh, tái khám sau 3 tháng"
}
```

### 7. Lấy thống kê
```
GET /api/statistics
```

Response:
```json
{
  "total": 10,
  "pending": 3,
  "confirmed": 5,
  "completed": 2,
  "rejected": 0
}
```

## 📝 Cấu trúc Project

```
doctor-appointment-system/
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
    │       ├── Statistics.js         # Dashboard thống kê
    │       ├── FilterBar.js          # Bộ lọc
    │       ├── AppointmentList.js    # Danh sách lịch khám
    │       └── AppointmentModal.js   # Modal chi tiết & cập nhật
    └── package.json
```

## 🎨 Giao diện chính

### 1. **Dashboard**
- Thống kê: Tổng lịch khám, chờ xác nhận, đã xác nhận, hoàn tất, bị từ chối
- Bộ lọc: Theo bác sĩ, trạng thái, ngày

### 2. **Danh sách lịch khám**
- Tên bệnh nhân, phòng ban
- Bác sĩ, thời gian khám
- Lý do khám, trạng thái
- Click để xem chi tiết

### 3. **Modal Chi tiết**
- **View mode**: Xem toàn bộ thông tin
  - Thông tin bệnh nhân (tên, email, SĐT, phòng ban)
  - Thông tin bác sĩ (tên, chuyên khoa)
  - Chi tiết lịch khám (ngày, giờ, lý do)
  - Ghi chú hiện tại

- **Action modes** (tùy theo trạng thái):
  - **Xác nhận**: Thêm ghi chú chuẩn bị
  - **Từ chối**: Nhập lý do từ chối
  - **Hoàn tất**: Ghi kết quả và ghi chú khám

## 🔄 Trạng thái Lịch Khám

- **⏳ PENDING** - Chờ xác nhận từ bác sĩ
- **✓ CONFIRMED** - Đã xác nhận, chờ khám
- **🏁 COMPLETED** - Hoàn tất khám
- **✕ REJECTED** - Bị từ chối/Hủy

## ✨ Tính năng đặc biệt

✓ **Multi-step Modal** - View → Confirm/Reject/Complete  
✓ **Real-time Status** - Cập nhật trạng thái ngay lập tức  
✓ **Advanced Filtering** - Lọc theo bác sĩ, trạng thái, ngày  
✓ **Statistics Dashboard** - Overview trực quan  
✓ **Rich Form Validation** - Kiểm tra đầy đủ dữ liệu  
✓ **Responsive UI** - Mobile-first design  

## 🚀 Mở rộng thêm

- [ ] Email notification (xác nhận/từ chối)
- [ ] SMS reminder trước khám
- [ ] Calendar view
- [ ] Export PDF hóa đơn
- [ ] Patient/Doctor authentication
- [ ] Multi-doctor schedule
- [ ] Appointment history archive
- [ ] Rating & Review
- [ ] Integration với ERP system

## 🎓 Học tập

Dự án này demo các khái niệm:
- Multi-step modal pattern
- Advanced filtering
- RESTful API design
- State management
- Conditional rendering
- Responsive design
- Form handling
- Data visualization

---

**Status**: ✅ Hoàn thành  
**Thời gian**: ~50 phút  
**Độ khó**: Trung bình - Khó
