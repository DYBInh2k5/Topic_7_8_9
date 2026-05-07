import React, { useState, useEffect } from 'react';
import RoomList from './components/RoomList';
import BookingModal from './components/BookingModal';
import BookingHistory from './components/BookingHistory';
import './styles.css';

function App() {
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [customerEmail, setCustomerEmail] = useState('');
  const [showBookings, setShowBookings] = useState(false);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await fetch('/api/rooms');
      const data = await response.json();
      setRooms(data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setShowModal(true);
  };

  const handleBookingSubmit = async (bookingData) => {
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        const newBooking = await response.json();
        setShowModal(false);
        setSelectedRoom(null);
        alert('✅ Đặt phòng thành công! Booking ID: ' + newBooking.id);
        fetchBookings(bookingData.customerEmail);
      }
    } catch (error) {
      console.error('Error booking room:', error);
    }
  };

  const fetchBookings = async (email) => {
    if (!email) {
      alert('Vui lòng nhập email để xem lịch sử đặt phòng');
      return;
    }
    try {
      const response = await fetch(`/api/bookings?email=${email}`);
      const data = await response.json();
      setBookings(data);
      setCustomerEmail(email);
      setShowBookings(true);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Bạn chắc chắn muốn hủy đặt phòng này?')) {
      try {
        await fetch(`/api/bookings/${bookingId}/cancel`, { method: 'PUT' });
        fetchBookings(customerEmail);
      } catch (error) {
        console.error('Error cancelling booking:', error);
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🏨 Hệ Thống Đặt Phòng Khách Sạn</h1>
        <p className="subtitle">Đặt phòng ngay - Giá tốt - Dịch vụ tốt nhất</p>
      </header>

      <div className="app-content">
        {!showBookings ? (
          <>
            <div className="search-section">
              <input
                type="email"
                placeholder="Nhập email để xem lịch sử đặt phòng"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="email-input"
              />
              <button 
                className="btn-search"
                onClick={() => fetchBookings(customerEmail)}
              >
                🔍 Xem lịch sử
              </button>
            </div>

            <RoomList 
              rooms={rooms}
              onBookRoom={handleBookRoom}
            />

            {showModal && selectedRoom && (
              <BookingModal
                room={selectedRoom}
                onClose={() => {
                  setShowModal(false);
                  setSelectedRoom(null);
                }}
                onSubmit={handleBookingSubmit}
              />
            )}
          </>
        ) : (
          <>
            <button 
              className="btn-back"
              onClick={() => {
                setShowBookings(false);
                setBookings([]);
              }}
            >
              ← Quay lại
            </button>
            <BookingHistory 
              bookings={bookings}
              onCancelBooking={handleCancelBooking}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
