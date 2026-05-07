import React from 'react';

function Statistics({ stats }) {
  const statItems = [
    { label: 'Tổng lịch khám', value: stats.total || 0, icon: '📅', color: '#667eea' },
    { label: 'Chờ xác nhận', value: stats.pending || 0, icon: '⏳', color: '#ffc107' },
    { label: 'Đã xác nhận', value: stats.confirmed || 0, icon: '✓', color: '#28a745' },
    { label: 'Hoàn tất', value: stats.completed || 0, icon: '🏁', color: '#17a2b8' },
    { label: 'Bị từ chối', value: stats.rejected || 0, icon: '✕', color: '#dc3545' }
  ];

  return (
    <div className="statistics-container">
      {statItems.map((item, index) => (
        <div key={index} className="stat-card" style={{ borderLeftColor: item.color }}>
          <div className="stat-icon">{item.icon}</div>
          <div className="stat-info">
            <div className="stat-value">{item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Statistics;
