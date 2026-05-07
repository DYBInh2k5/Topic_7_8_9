import React from 'react';

function AppointmentList({ appointments, onSelectAppointment }) {
  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { label: '⏳ Chờ xác nhận', className: 'status-pending' },
      CONFIRMED: { label: '✓ Đã xác nhận', className: 'status-confirmed' },
      COMPLETED: { label: '🏁 Hoàn tất', className: 'status-completed' },
      REJECTED: { label: '✕ Bị từ chối', className: 'status-rejected' }
    };
    const statusInfo = statusMap[status] || { label: status, className: 'status-default' };
    return <span className={`status-badge ${statusInfo.className}`}>{statusInfo.label}</span>;
  };

  const formatDateTime = (date, time) => {
    const dateObj = new Date(date);
    return `${dateObj.toLocaleDateString('vi-VN')} lúc ${time}`;
  };

  if (appointments.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 Không có lịch khám nào</p>
      </div>
    );
  }

  return (
    <div className="appointments-container">
      <h2 className="section-title">📋 Danh sách lịch khám</h2>
      <div className="appointments-list">
        {appointments.map(appointment => (
          <div 
            key={appointment.id} 
            className="appointment-card"
            onClick={() => onSelectAppointment(appointment)}
          >
            <div className="appointment-header">
              <div className="appointment-main">
                <h3>👤 {appointment.employeeName}</h3>
                <p className="department">Phòng ban: {appointment.department}</p>
              </div>
              {getStatusBadge(appointment.status)}
            </div>

            <div className="appointment-body">
              <div className="info-row">
                <span className="label">⚕️ Bác sĩ:</span>
                <span>{appointment.doctorName} ({appointment.specialization})</span>
              </div>
              
              <div className="info-row">
                <span className="label">📅 Thời gian:</span>
                <span>{formatDateTime(appointment.appointmentDate, appointment.appointmentTime)}</span>
              </div>

              <div className="info-row">
                <span className="label">🩺 Lý do khám:</span>
                <span>{appointment.reason}</span>
              </div>

              {appointment.notes && (
                <div className="info-row">
                  <span className="label">📝 Ghi chú:</span>
                  <span>{appointment.notes}</span>
                </div>
              )}
            </div>

            <div className="appointment-footer">
              <button className="btn-view-details">
                Xem chi tiết & Cập nhật
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AppointmentList;
