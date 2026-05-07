import React from 'react';

function BookingHistory({ bookings, onCancelBooking }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      CONFIRMED: { label: '✓ Xác nhận', className: 'status-confirmed' },
      PENDING: { label: '⏳ Chờ xác nhận', className: 'status-pending' },
      CANCELLED: { label: '✕ Đã hủy', className: 'status-cancelled' }
    };
    const statusInfo = statusMap[status] || { label: status, className: 'status-default' };
    return <span className={`status-badge ${statusInfo.className}`}>{statusInfo.label}</span>;
  };

  const calculateNights = (checkIn, checkOut) => {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    return Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  };

  if (bookings.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Bạn chưa có lần đặt phòng nào</p>
      </div>
    );
  }

  return (
    <div className="bookings-container">
      <h2 className="section-title">📋 Lịch sử đặt phòng</h2>
      <div className="bookings-list">
        {bookings.map((booking) => {
          const nights = calculateNights(booking.checkInDate, booking.checkOutDate);
          return (
            <div key={booking.id} className="booking-card">
              <div className="booking-header">
                <div>
                  <h3>{booking.roomName}</h3>
                  <p className="booking-id">ID: {booking.id.substring(0, 8)}...</p>
                </div>
                {getStatusBadge(booking.status)}
              </div>

              <div className="booking-grid">
                <div className="booking-info">
                  <span className="label">📅 Nhận phòng:</span>
                  <span>{formatDate(booking.checkInDate)}</span>
                </div>
                <div className="booking-info">
                  <span className="label">📅 Trả phòng:</span>
                  <span>{formatDate(booking.checkOutDate)}</span>
                </div>
                <div className="booking-info">
                  <span className="label">🌙 Số đêm:</span>
                  <span>{nights} đêm</span>
                </div>
                <div className="booking-info">
                  <span className="label">👥 Khách:</span>
                  <span>{booking.numberOfGuests} người</span>
                </div>
              </div>

              {booking.specialRequests && (
                <div className="special-requests">
                  <span className="label">✨ Yêu cầu đặc biệt:</span>
                  <span>{booking.specialRequests}</span>
                </div>
              )}

              <div className="booking-footer">
                <div className="total-price">
                  <span className="label">Tổng tiền:</span>
                  <span className="amount">${booking.totalPrice}</span>
                </div>
                {booking.status === 'CONFIRMED' && (
                  <button 
                    className="btn-cancel-booking"
                    onClick={() => onCancelBooking(booking.id)}
                  >
                    Hủy đặt phòng
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BookingHistory;
