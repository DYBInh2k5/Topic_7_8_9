import React, { useState } from 'react';

function BookingModal({ room, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    roomId: room.id,
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'checkInDate' || name === 'checkOutDate') {
      calculateNights({ ...formData, [name]: value });
    }
  };

  const calculateNights = (data) => {
    if (data.checkInDate && data.checkOutDate) {
      const checkIn = new Date(data.checkInDate);
      const checkOut = new Date(data.checkOutDate);
      const diff = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      
      if (diff > 0) {
        setNights(diff);
        setTotalPrice(diff * room.price);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Vui lòng nhập tên khách hàng';
    }
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Vui lòng nhập email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Email không hợp lệ';
    }
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Vui lòng nhập số điện thoại';
    }
    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Vui lòng chọn ngày nhận phòng';
    }
    if (!formData.checkOutDate) {
      newErrors.checkOutDate = 'Vui lòng chọn ngày trả phòng';
    }
    if (formData.numberOfGuests < 1 || formData.numberOfGuests > room.capacity) {
      newErrors.numberOfGuests = `Số khách phải từ 1 đến ${room.capacity}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content booking-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Đặt Phòng: {room.name}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {/* Thông tin khách hàng */}
          <fieldset>
            <legend>👤 Thông tin khách hàng</legend>
            
            <div className="form-group">
              <label>Tên đầy đủ *</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
              />
              {errors.customerName && <span className="error">{errors.customerName}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  placeholder="example@email.com"
                />
                {errors.customerEmail && <span className="error">{errors.customerEmail}</span>}
              </div>

              <div className="form-group">
                <label>Số điện thoại *</label>
                <input
                  type="tel"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  placeholder="0912345678"
                />
                {errors.customerPhone && <span className="error">{errors.customerPhone}</span>}
              </div>
            </div>
          </fieldset>

          {/* Ngày và phòng */}
          <fieldset>
            <legend>📅 Ngày và phòng</legend>

            <div className="form-row">
              <div className="form-group">
                <label>Ngày nhận phòng *</label>
                <input
                  type="date"
                  name="checkInDate"
                  value={formData.checkInDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                />
                {errors.checkInDate && <span className="error">{errors.checkInDate}</span>}
              </div>

              <div className="form-group">
                <label>Ngày trả phòng *</label>
                <input
                  type="date"
                  name="checkOutDate"
                  value={formData.checkOutDate}
                  onChange={handleChange}
                  min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                />
                {errors.checkOutDate && <span className="error">{errors.checkOutDate}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Số khách *</label>
              <select
                name="numberOfGuests"
                value={formData.numberOfGuests}
                onChange={handleChange}
              >
                {Array.from({ length: room.capacity }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} khách
                  </option>
                ))}
              </select>
              {errors.numberOfGuests && <span className="error">{errors.numberOfGuests}</span>}
            </div>
          </fieldset>

          {/* Yêu cầu đặc biệt */}
          <fieldset>
            <legend>✨ Yêu cầu đặc biệt (tùy chọn)</legend>
            <div className="form-group">
              <label>Yêu cầu/Ghi chú</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Ví dụ: Phòng hướng biển, tầng cao..."
                rows="3"
              />
            </div>
          </fieldset>

          {/* Tóm tắt giá */}
          {nights > 0 && (
            <div className="price-summary">
              <div className="summary-row">
                <span>${room.price} x {nights} đêm</span>
                <span className="total">${totalPrice}</span>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="modal-buttons">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn-submit">
              ✓ Xác nhận đặt phòng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
