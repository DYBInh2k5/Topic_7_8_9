import React, { useState } from 'react';

function AppointmentModal({ appointment, onClose, onConfirm, onReject, onComplete }) {
  const [action, setAction] = useState(null); // 'confirm', 'reject', 'complete'
  const [notes, setNotes] = useState(appointment.notes || '');
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    onConfirm(appointment.id, notes);
  };

  const handleReject = () => {
    if (!reason.trim()) {
      alert('Vui lòng nhập lý do từ chối');
      return;
    }
    onReject(appointment.id, reason);
  };

  const handleComplete = () => {
    onComplete(appointment.id, notes);
  };

  const formatDateTime = (date, time) => {
    const dateObj = new Date(date);
    return `${dateObj.toLocaleDateString('vi-VN')} lúc ${time}`;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { label: '⏳ Chờ xác nhận', className: 'modal-status-pending' },
      CONFIRMED: { label: '✓ Đã xác nhận', className: 'modal-status-confirmed' },
      COMPLETED: { label: '🏁 Hoàn tất', className: 'modal-status-completed' },
      REJECTED: { label: '✕ Bị từ chối', className: 'modal-status-rejected' }
    };
    const statusInfo = statusMap[status] || { label: status, className: 'modal-status-default' };
    return <span className={`modal-status-badge ${statusInfo.className}`}>{statusInfo.label}</span>;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content appointment-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>📋 Chi tiết lịch khám</h2>
            <div className="modal-subheader">
              {getStatusBadge(appointment.status)}
            </div>
          </div>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        {!action ? (
          // View mode
          <div className="modal-body">
            <fieldset>
              <legend>👤 Thông tin bệnh nhân</legend>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Tên:</span>
                  <span>{appointment.employeeName}</span>
                </div>
                <div className="info-item">
                  <span className="label">Email:</span>
                  <span>{appointment.employeeEmail}</span>
                </div>
                <div className="info-item">
                  <span className="label">Điện thoại:</span>
                  <span>{appointment.employeePhone}</span>
                </div>
                <div className="info-item">
                  <span className="label">Phòng ban:</span>
                  <span>{appointment.department}</span>
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend>⚕️ Thông tin bác sĩ</legend>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Tên:</span>
                  <span>{appointment.doctorName}</span>
                </div>
                <div className="info-item">
                  <span className="label">Chuyên khoa:</span>
                  <span>{appointment.specialization}</span>
                </div>
                <div className="info-item">
                  <span className="label">Email:</span>
                  <span>{appointment.doctorName}</span>
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend>📅 Chi tiết lịch khám</legend>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Ngày & Giờ:</span>
                  <span>{formatDateTime(appointment.appointmentDate, appointment.appointmentTime)}</span>
                </div>
                <div className="info-item">
                  <span className="label">Lý do khám:</span>
                  <span>{appointment.reason}</span>
                </div>
                {appointment.notes && (
                  <div className="info-item full-width">
                    <span className="label">Ghi chú:</span>
                    <span>{appointment.notes}</span>
                  </div>
                )}
              </div>
            </fieldset>

            {appointment.status === 'PENDING' && (
              <div className="action-buttons">
                <button 
                  className="btn-confirm"
                  onClick={() => setAction('confirm')}
                >
                  ✓ Xác nhận lịch khám
                </button>
                <button 
                  className="btn-reject"
                  onClick={() => setAction('reject')}
                >
                  ✕ Từ chối
                </button>
              </div>
            )}

            {appointment.status === 'CONFIRMED' && (
              <div className="action-buttons">
                <button 
                  className="btn-complete"
                  onClick={() => setAction('complete')}
                >
                  🏁 Hoàn tất khám
                </button>
                <button 
                  className="btn-reject"
                  onClick={() => setAction('reject')}
                >
                  ✕ Từ chối/Hủy
                </button>
              </div>
            )}

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={onClose}>
                Đóng
              </button>
            </div>
          </div>
        ) : action === 'confirm' ? (
          // Confirm mode
          <div className="modal-body">
            <fieldset>
              <legend>✓ Xác nhận lịch khám</legend>
              <div className="form-group">
                <label>Ghi chú (tùy chọn)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Yêu cầu bệnh nhân chuẩn bị trước cuộc khám..."
                  rows="4"
                />
              </div>
            </fieldset>

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setAction(null)}>
                Quay lại
              </button>
              <button className="btn-submit confirm" onClick={handleConfirm}>
                ✓ Xác nhận
              </button>
            </div>
          </div>
        ) : action === 'reject' ? (
          // Reject mode
          <div className="modal-body">
            <fieldset>
              <legend>✕ Từ chối lịch khám</legend>
              <div className="form-group">
                <label>Lý do từ chối *</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ví dụ: Bác sĩ đã lên lịch khác, yêu cầu đặt lại..."
                  rows="4"
                />
              </div>
            </fieldset>

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setAction(null)}>
                Quay lại
              </button>
              <button className="btn-submit reject" onClick={handleReject}>
                ✕ Từ chối
              </button>
            </div>
          </div>
        ) : action === 'complete' ? (
          // Complete mode
          <div className="modal-body">
            <fieldset>
              <legend>🏁 Hoàn tất lịch khám</legend>
              <div className="form-group">
                <label>Kết quả & Ghi chú khám</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Bệnh nhân khỏe mạnh, tái khám sau 3 tháng..."
                  rows="4"
                />
              </div>
            </fieldset>

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setAction(null)}>
                Quay lại
              </button>
              <button className="btn-submit complete" onClick={handleComplete}>
                🏁 Hoàn tất
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default AppointmentModal;
