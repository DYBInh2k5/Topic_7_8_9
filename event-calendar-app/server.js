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
  db.run(`
    CREATE TABLE events (
      id TEXT PRIMARY KEY,
      employeeId TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      startTime TEXT NOT NULL,
      endTime TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// API: Thêm sự kiện mới
app.post('/api/events', (req, res) => {
  const { employeeId, title, description, startTime, endTime } = req.body;

  if (!employeeId || !title || !startTime || !endTime) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const eventId = uuidv4();
  db.run(
    `INSERT INTO events (id, employeeId, title, description, startTime, endTime) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [eventId, employeeId, title, description, startTime, endTime],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        id: eventId,
        employeeId,
        title,
        description,
        startTime,
        endTime,
      });
    }
  );
});

// API: Lấy danh sách sự kiện theo nhân viên
app.get('/api/events/:employeeId', (req, res) => {
  const { employeeId } = req.params;

  db.all(
    `SELECT * FROM events WHERE employeeId = ? ORDER BY startTime`,
    [employeeId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows || []);
    }
  );
});

// API: Xóa sự kiện
app.delete('/api/events/:eventId', (req, res) => {
  const { eventId } = req.params;

  db.run(`DELETE FROM events WHERE id = ?`, [eventId], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Event deleted' });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✓ Backend running on http://localhost:${PORT}`);
});
