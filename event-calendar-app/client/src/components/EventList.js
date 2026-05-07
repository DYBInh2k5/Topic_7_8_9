import React from 'react';

function EventList({ events, onDelete }) {
  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString('vi-VN');
  };

  if (events.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Chưa có sự kiện nào. Hãy thêm công việc hoặc sự kiện!</p>
      </div>
    );
  }

  return (
    <div className="events-list">
      <h2>Danh sách công việc/sự kiện</h2>
      {events.map((event) => (
        <div key={event.id} className="event-card">
          <div className="event-header">
            <h3>{event.title}</h3>
            <button
              className="btn-delete"
              onClick={() => onDelete(event.id)}
              title="Xóa sự kiện"
            >
              🗑️
            </button>
          </div>

          {event.description && (
            <p className="event-description">{event.description}</p>
          )}

          <div className="event-times">
            <div className="time-item">
              <span className="label">Bắt đầu:</span>
              <span>{formatDateTime(event.startTime)}</span>
            </div>
            <div className="time-item">
              <span className="label">Kết thúc:</span>
              <span>{formatDateTime(event.endTime)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventList;
