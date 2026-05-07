const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  // Bảng phòng khách sạn
  db.run(`
    CREATE TABLE rooms (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      capacity INTEGER NOT NULL,
      price REAL NOT NULL,
      amenities TEXT,
      image TEXT
    )
  `);

  // Bảng đặt phòng
  db.run(`
    CREATE TABLE bookings (
      id TEXT PRIMARY KEY,
      roomId TEXT NOT NULL,
      customerName TEXT NOT NULL,
      customerEmail TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      checkInDate TEXT NOT NULL,
      checkOutDate TEXT NOT NULL,
      numberOfGuests INTEGER NOT NULL,
      totalPrice REAL NOT NULL,
      status TEXT DEFAULT 'PENDING',
      specialRequests TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(roomId) REFERENCES rooms(id)
    )
  `);

  // Insert sample rooms
  const rooms = [
    {
      id: 'room_001',
      name: 'Phòng Đơn Tiêu Chuẩn',
      type: 'SINGLE',
      capacity: 1,
      price: 50,
      amenities: 'WiFi, TV, Phòng tắm riêng',
      image: '🛏️'
    },
    {
      id: 'room_002',
      name: 'Phòng Đôi Tiêu Chuẩn',
      type: 'DOUBLE',
      capacity: 2,
      price: 80,
      amenities: 'WiFi, TV, Phòng tắm riêng, Minibar',
      image: '🛏️🛏️'
    },
    {
      id: 'room_003',
      name: 'Phòng Gia Đình',
      type: 'FAMILY',
      capacity: 4,
      price: 120,
      amenities: 'WiFi, TV, Phòng tắm, Phòng khách, Minibar',
      image: '🏠'
    },
    {
      id: 'room_004',
      name: 'Phòng VIP Deluxe',
      type: 'DELUXE',
      capacity: 2,
      price: 150,
      amenities: 'WiFi, Smart TV, Spa, Minibar, View tầng cao',
      image: '👑'
    }
  ];

  rooms.forEach(room => {
    db.run(
      `INSERT INTO rooms VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [room.id, room.name, room.type, room.capacity, room.price, room.amenities, room.image]
    );
  });
});

// API: Lấy danh sách phòng
app.get('/api/rooms', (req, res) => {
  db.all(`SELECT * FROM rooms`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// API: Kiểm tra phòng trống trong khoảng thời gian
app.get('/api/rooms/available/:roomId', (req, res) => {
  const { roomId } = req.params;
  const { checkIn, checkOut } = req.query;

  db.all(
    `SELECT * FROM bookings 
     WHERE roomId = ? 
     AND status IN ('PENDING', 'CONFIRMED')
     AND (
       (checkInDate < ? AND checkOutDate > ?)
     )`,
    [roomId, checkOut, checkIn],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        available: rows.length === 0,
        conflictingBookings: rows
      });
    }
  );
});

// API: Tạo đặt phòng mới
app.post('/api/bookings', (req, res) => {
  const {
    roomId,
    customerName,
    customerEmail,
    customerPhone,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    specialRequests
  } = req.body;

  if (!roomId || !customerName || !customerEmail || !checkInDate || !checkOutDate) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Lấy giá phòng
  db.get(`SELECT price FROM rooms WHERE id = ?`, [roomId], (err, room) => {
    if (err || !room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    // Tính số ngày
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return res.status(400).json({ error: 'Check-out date must be after check-in date' });
    }

    const totalPrice = room.price * nights;
    const bookingId = uuidv4();

    db.run(
      `INSERT INTO bookings 
       (id, roomId, customerName, customerEmail, customerPhone, checkInDate, checkOutDate, numberOfGuests, totalPrice, specialRequests, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        bookingId,
        roomId,
        customerName,
        customerEmail,
        customerPhone,
        checkInDate,
        checkOutDate,
        numberOfGuests,
        totalPrice,
        specialRequests || null,
        'CONFIRMED'
      ],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
          id: bookingId,
          roomId,
          customerName,
          customerEmail,
          checkInDate,
          checkOutDate,
          nights,
          totalPrice,
          status: 'CONFIRMED'
        });
      }
    );
  });
});

// API: Lấy danh sách đặt phòng
app.get('/api/bookings', (req, res) => {
  const { email } = req.query;

  let query = `SELECT b.*, r.name as roomName, r.type as roomType 
               FROM bookings b 
               JOIN rooms r ON b.roomId = r.id`;
  let params = [];

  if (email) {
    query += ` WHERE b.customerEmail = ?`;
    params.push(email);
  }

  query += ` ORDER BY b.checkInDate DESC`;

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// API: Hủy đặt phòng
app.put('/api/bookings/:bookingId/cancel', (req, res) => {
  const { bookingId } = req.params;

  db.run(
    `UPDATE bookings SET status = 'CANCELLED' WHERE id = ?`,
    [bookingId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Booking cancelled', bookingId });
    }
  );
});

// API: Xác nhận đặt phòng
app.put('/api/bookings/:bookingId/confirm', (req, res) => {
  const { bookingId } = req.params;

  db.run(
    `UPDATE bookings SET status = 'CONFIRMED' WHERE id = ?`,
    [bookingId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Booking confirmed', bookingId });
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✓ Hotel Booking Backend running on http://localhost:${PORT}`);
});
