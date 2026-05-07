import React, { useState } from 'react';

function AddEventModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title || !startTime || !endTime) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (new Date(startTime) >= new Date(endTime)) {
      setError('Thời gian kết thúc phải sau thời gian bắt đầu');
      return;
    }

    onAdd({
      title,
      description,
      startTime,
      endTime,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setStartTime('');
    setEndTime('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Thêm công việc/sự kiện</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên công việc/sự kiện *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Họp dự án, Đi khám sức khỏe"
            />
          </div>

          <div className="form-group">
            <label>Mô tả</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Thêm thông tin chi tiết..."
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Thời gian bắt đầu *</label>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Thời gian kết thúc *</label>
              <input
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-buttons">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn-submit">
              Thêm sự kiện
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEventModal;
