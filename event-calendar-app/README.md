# 📅 Employee Event Calendar System

Hệ thống quản lý lịch công việc/sự kiện cá nhân cho nhân viên.

## 🎯 Tính năng

✅ **Thêm công việc/sự kiện** - Modal popup để chọn thời gian  
✅ **Lưu trữ sự kiện** - Backend API với SQLite database  
✅ **Xem danh sách** - Hiển thị tất cả sự kiện theo thời gian  
✅ **Xóa sự kiện** - Quản lý lịch biểu  

## 🛠️ Công nghệ sử dụng

**Backend:**
- Node.js + Express
- SQLite3 (In-memory database)
- CORS, UUID

**Frontend:**
- React 18
- CSS3 (Responsive design)
- Fetch API

## 📦 Cài đặt

1. **Clone/Extract project**
   ```bash
   cd event-calendar-app
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ..
   ```

3. **Chạy ứng dụng (cả Backend + Frontend)**
   ```bash
   npm run dev
   ```
   - Backend chạy trên: `http://localhost:5000`
   - Frontend chạy trên: `http://localhost:3000`

## 📊 API Endpoints

### 1. Thêm sự kiện (POST)
```
POST /api/events
Content-Type: application/json

{
  "employeeId": "EMP001",
  "title": "Họp dự án",
  "description": "Thảo luận yêu cầu dự án",
  "startTime": "2026-05-07T14:00:00",
  "endTime": "2026-05-07T15:30:00"
}
```

### 2. Lấy danh sách sự kiện (GET)
```
GET /api/events/:employeeId
```

### 3. Xóa sự kiện (DELETE)
```
DELETE /api/events/:eventId
```

## 📝 Cấu trúc file

```
event-calendar-app/
├── server.js                     # Backend Express server
├── package.json                  # Dependencies
├── README.md                     # Hướng dẫn
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js               # Component chính
    │   ├── styles.css           # Styling
    │   ├── index.js
    │   └── components/
    │       ├── AddEventModal.js  # Modal form
    │       └── EventList.js      # Hiển thị danh sách
    └── package.json
```

## 🎨 Giao diện

- **Modal Popup**: Form nhập tiêu đề, mô tả, thời gian bắt đầu/kết thúc
- **Event Card**: Hiển thị chi tiết sự kiện, nút xóa
- **Responsive**: Hoạt động tốt trên desktop và mobile

## ✨ Tính năng đặc biệt

✓ Validate dữ liệu (thời gian kết thúc phải sau bắt đầu)  
✓ Hiển thị thời gian theo format Việt Nam  
✓ UI hiện đại với gradient color  
✓ Animation mượt mà  
✓ Error handling

## 🚀 Mở rộng thêm

- Thêm chức năng chỉnh sửa sự kiện
- Lọc/tìm kiếm sự kiện
- Thêm thông báo (notifications)
- Tích hợp lịch Google Calendar
- Thêm database thực (PostgreSQL, MongoDB)

---

**Status**: ✅ Hoàn thành  
**Thời gian phát triển**: ~25 phút
