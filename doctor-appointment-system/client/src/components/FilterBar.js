import React from 'react';

function FilterBar({ doctors, filters, onFilterChange }) {
  const handleDoctorChange = (e) => {
    onFilterChange({ ...filters, doctorId: e.target.value });
  };

  const handleStatusChange = (e) => {
    onFilterChange({ ...filters, status: e.target.value });
  };

  const handleDateChange = (e) => {
    onFilterChange({ ...filters, date: e.target.value });
  };

  const handleReset = () => {
    onFilterChange({ doctorId: '', status: '', date: '' });
  };

  return (
    <div className="filter-bar">
      <h3>🔍 Lọc và tìm kiếm</h3>
      <div className="filters-container">
        <div className="filter-group">
          <label>Bác sĩ</label>
          <select value={filters.doctorId} onChange={handleDoctorChange}>
            <option value="">Tất cả bác sĩ</option>
            {doctors.map(doctor => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name} - {doctor.specialization}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Trạng thái</label>
          <select value={filters.status} onChange={handleStatusChange}>
            <option value="">Tất cả trạng thái</option>
            <option value="PENDING">⏳ Chờ xác nhận</option>
            <option value="CONFIRMED">✓ Đã xác nhận</option>
            <option value="COMPLETED">🏁 Hoàn tất</option>
            <option value="REJECTED">✕ Bị từ chối</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Ngày khám</label>
          <input
            type="date"
            value={filters.date}
            onChange={handleDateChange}
          />
        </div>

        <button className="btn-reset" onClick={handleReset}>
          Xóa bộ lọc
        </button>
      </div>
    </div>
  );
}

export default FilterBar;
