import React from 'react';

function RoomList({ rooms, onBookRoom }) {
  const getRoomTypeLabel = (type) => {
    const labels = {
      SINGLE: '🛏️ Phòng Đơn',
      DOUBLE: '🛏️🛏️ Phòng Đôi',
      FAMILY: '🏠 Phòng Gia Đình',
      DELUXE: '👑 Phòng VIP Deluxe'
    };
    return labels[type] || type;
  };

  return (
    <div className="rooms-grid">
      <h2 className="section-title">Các Phòng Có Sẵn</h2>
      <div className="rooms-container">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <div className="room-image">{room.image}</div>
            
            <div className="room-info">
              <h3>{room.name}</h3>
              <p className="room-type">{getRoomTypeLabel(room.type)}</p>
              
              <div className="room-details">
                <span className="detail-item">👥 Sức chứa: {room.capacity} người</span>
                <span className="detail-item">🛏️ {room.amenities}</span>
              </div>

              <div className="room-footer">
                <div className="price">
                  <span className="amount">${room.price}</span>
                  <span className="unit">/đêm</span>
                </div>
                <button 
                  className="btn-book"
                  onClick={() => onBookRoom(room)}
                >
                  Đặt phòng
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RoomList;
