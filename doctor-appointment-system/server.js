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
  // Bảng nhân viên (bệnh nhân/khách hàng)
  db.run(`
    CREATE TABLE employees (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      department TEXT
    )
  `);

  // Bảng bác sĩ
  db.run(`
    CREATE TABLE doctors (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      specialization TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL
    )
  `);

  // Bảng lịch khám
  db.run(`
    CREATE TABLE appointments (
      id TEXT PRIMARY KEY,
      employeeId TEXT NOT NULL,
      doctorId TEXT NOT NULL,
      appointmentDate TEXT NOT NULL,
      appointmentTime TEXT NOT NULL,
      reason TEXT NOT NULL,
      status TEXT DEFAULT 'PENDING',
      notes TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(employeeId) REFERENCES employees(id),
      FOREIGN KEY(doctorId) REFERENCES doctors(id)
    )
  `);

  // Insert sample employees
  const employees = [
    { id: 'emp_001', name: 'Nguyễn Văn A', email: 'vana@company.com', phone: '0912345678', department: 'IT' },
    { id: 'emp_002', name: 'Trần Thị B', email: 'thib@company.com', phone: '0912345679', department: 'HR' },
    { id: 'emp_003', name: 'Lê Văn C', email: 'vanc@company.com', phone: '0912345680', department: 'Sales' },
    { id: 'emp_004', name: 'Phạm Thị D', email: 'thid@company.com', phone: '0912345681', department: 'Finance' }
  ];

  employees.forEach(emp => {
    db.run(
      `INSERT INTO employees VALUES (?, ?, ?, ?, ?)`,
      [emp.id, emp.name, emp.email, emp.phone, emp.department]
    );
  });

  // Insert sample doctors
  const doctors = [
    { id: 'doc_001', name: 'Dr. Trần Minh Hạnh', specialization: 'Nha khoa', email: 'tminh@clinic.com', phone: '0987654321' },
    { id: 'doc_002', name: 'Dr. Ngô Thị Hương', specialization: 'Tim mạch', email: 'nhuong@clinic.com', phone: '0987654322' },
    { id: 'doc_003', name: 'Dr. Đặng Văn Long', specialization: 'Hô hấp', email: 'dlong@clinic.com', phone: '0987654323' }
  ];

  doctors.forEach(doc => {
    db.run(
      `INSERT INTO doctors VALUES (?, ?, ?, ?, ?)`,
      [doc.id, doc.name, doc.specialization, doc.email, doc.phone]
    );
  });

  // Insert sample appointments
  const appointments = [
    {
      id: uuidv4(),
      employeeId: 'emp_001',
      doctorId: 'doc_001',
      appointmentDate: '2026-05-08',
      appointmentTime: '09:00',
      reason: 'Khám tổng quát',
      status: 'PENDING'
    },
    {
      id: uuidv4(),
      employeeId: 'emp_002',
      doctorId: 'doc_002',
      appointmentDate: '2026-05-08',
      appointmentTime: '10:30',
      reason: 'Khám tim mạch',
      status: 'PENDING'
    },
    {
      id: uuidv4(),
      employeeId: 'emp_003',
      doctorId: 'doc_001',
      appointmentDate: '2026-05-09',
      appointmentTime: '14:00',
      reason: 'Kiểm tra sức khỏe răng',
      status: 'CONFIRMED'
    }
  ];

  appointments.forEach(apt => {
    db.run(
      `INSERT INTO appointments (id, employeeId, doctorId, appointmentDate, appointmentTime, reason, status, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [apt.id, apt.employeeId, apt.doctorId, apt.appointmentDate, apt.appointmentTime, apt.reason, apt.status, null]
    );
  });
});

// API: Lấy danh sách bác sĩ
app.get('/api/doctors', (req, res) => {
  db.all(`SELECT * FROM doctors`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// API: Lấy danh sách lịch khám (có filter)
app.get('/api/appointments', (req, res) => {
  const { doctorId, status, date } = req.query;

  let query = `
    SELECT a.*, e.name as employeeName, e.email as employeeEmail, e.department,
           d.name as doctorName, d.specialization
    FROM appointments a
    JOIN employees e ON a.employeeId = e.id
    JOIN doctors d ON a.doctorId = d.id
    WHERE 1=1
  `;
  let params = [];

  if (doctorId) {
    query += ` AND a.doctorId = ?`;
    params.push(doctorId);
  }

  if (status) {
    query += ` AND a.status = ?`;
    params.push(status);
  }

  if (date) {
    query += ` AND a.appointmentDate = ?`;
    params.push(date);
  }

  query += ` ORDER BY a.appointmentDate, a.appointmentTime`;

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// API: Lấy chi tiết một lịch khám
app.get('/api/appointments/:appointmentId', (req, res) => {
  const { appointmentId } = req.params;

  db.get(
    `SELECT a.*, e.name as employeeName, e.email as employeeEmail, e.phone as employeePhone, e.department,
            d.name as doctorName, d.specialization
     FROM appointments a
     JOIN employees e ON a.employeeId = e.id
     JOIN doctors d ON a.doctorId = d.id
     WHERE a.id = ?`,
    [appointmentId],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(404).json({ error: 'Appointment not found' });
      res.json(row);
    }
  );
});

// API: Xác nhận lịch khám
app.put('/api/appointments/:appointmentId/confirm', (req, res) => {
  const { appointmentId } = req.params;
  const { notes } = req.body;

  db.run(
    `UPDATE appointments SET status = 'CONFIRMED', notes = ? WHERE id = ?`,
    [notes || null, appointmentId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Appointment confirmed', appointmentId });
    }
  );
});

// API: Từ chối lịch khám
app.put('/api/appointments/:appointmentId/reject', (req, res) => {
  const { appointmentId } = req.params;
  const { reason } = req.body;

  db.run(
    `UPDATE appointments SET status = 'REJECTED', notes = ? WHERE id = ?`,
    [reason || 'Lý do từ chối không được cung cấp', appointmentId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Appointment rejected', appointmentId });
    }
  );
});

// API: Hoàn tất/Kết thúc khám
app.put('/api/appointments/:appointmentId/complete', (req, res) => {
  const { appointmentId } = req.params;
  const { notes } = req.body;

  db.run(
    `UPDATE appointments SET status = 'COMPLETED', notes = ? WHERE id = ?`,
    [notes || null, appointmentId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Appointment completed', appointmentId });
    }
  );
});

// API: Tạo lịch khám mới
app.post('/api/appointments', (req, res) => {
  const { employeeId, doctorId, appointmentDate, appointmentTime, reason } = req.body;

  if (!employeeId || !doctorId || !appointmentDate || !appointmentTime || !reason) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const appointmentId = uuidv4();

  db.run(
    `INSERT INTO appointments (id, employeeId, doctorId, appointmentDate, appointmentTime, reason, status)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [appointmentId, employeeId, doctorId, appointmentDate, appointmentTime, reason, 'PENDING'],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        id: appointmentId,
        employeeId,
        doctorId,
        appointmentDate,
        appointmentTime,
        reason,
        status: 'PENDING'
      });
    }
  );
});

// API: Lấy thống kê
app.get('/api/statistics', (req, res) => {
  db.all(
    `SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending,
      SUM(CASE WHEN status = 'CONFIRMED' THEN 1 ELSE 0 END) as confirmed,
      SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) as completed,
      SUM(CASE WHEN status = 'REJECTED' THEN 1 ELSE 0 END) as rejected
     FROM appointments`,
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows[0]);
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✓ Doctor Appointment Backend running on http://localhost:${PORT}`);
});
