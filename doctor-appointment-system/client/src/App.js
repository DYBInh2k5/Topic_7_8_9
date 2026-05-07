import React, { useState, useEffect } from 'react';
import AppointmentList from './components/AppointmentList';
import AppointmentModal from './components/AppointmentModal';
import Statistics from './components/Statistics';
import FilterBar from './components/FilterBar';
import './styles.css';

function App() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [statistics, setStatistics] = useState({});
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({
    doctorId: '',
    status: '',
    date: ''
  });

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
    fetchStatistics();
  }, [filters]);

  const fetchAppointments = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.doctorId) queryParams.append('doctorId', filters.doctorId);
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.date) queryParams.append('date', filters.date);

      const response = await fetch(`/api/appointments?${queryParams}`);
      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const response = await fetch('/api/doctors');
      const data = await response.json();
      setDoctors(data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await fetch('/api/statistics');
      const data = await response.json();
      setStatistics(data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  const handleSelectAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  const handleConfirmAppointment = async (appointmentId, notes) => {
    try {
      await fetch(`/api/appointments/${appointmentId}/confirm`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes })
      });
      setShowModal(false);
      setSelectedAppointment(null);
      fetchAppointments();
      fetchStatistics();
    } catch (error) {
      console.error('Error confirming appointment:', error);
    }
  };

  const handleRejectAppointment = async (appointmentId, reason) => {
    try {
      await fetch(`/api/appointments/${appointmentId}/reject`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      });
      setShowModal(false);
      setSelectedAppointment(null);
      fetchAppointments();
      fetchStatistics();
    } catch (error) {
      console.error('Error rejecting appointment:', error);
    }
  };

  const handleCompleteAppointment = async (appointmentId, notes) => {
    try {
      await fetch(`/api/appointments/${appointmentId}/complete`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes })
      });
      setShowModal(false);
      setSelectedAppointment(null);
      fetchAppointments();
      fetchStatistics();
    } catch (error) {
      console.error('Error completing appointment:', error);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>⚕️ Hệ Thống Quản Lý Lịch Khám Bác Sĩ</h1>
        <p className="subtitle">Quản lý lịch khám bệnh nhân hiệu quả</p>
      </header>

      <Statistics stats={statistics} />

      <div className="app-content">
        <FilterBar 
          doctors={doctors}
          filters={filters}
          onFilterChange={setFilters}
        />

        <AppointmentList 
          appointments={appointments}
          onSelectAppointment={handleSelectAppointment}
        />
      </div>

      {showModal && selectedAppointment && (
        <AppointmentModal
          appointment={selectedAppointment}
          onClose={() => {
            setShowModal(false);
            setSelectedAppointment(null);
          }}
          onConfirm={handleConfirmAppointment}
          onReject={handleRejectAppointment}
          onComplete={handleCompleteAppointment}
        />
      )}
    </div>
  );
}

export default App;
