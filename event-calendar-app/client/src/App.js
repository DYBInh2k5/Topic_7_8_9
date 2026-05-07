import React, { useState, useEffect } from 'react';
import AddEventModal from './components/AddEventModal';
import EventList from './components/EventList';
import './styles.css';

function App() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [employeeId] = useState('EMP001'); // Mô phỏng employee ID

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`/api/events/${employeeId}`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleAddEvent = async (eventData) => {
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...eventData, employeeId }),
      });

      if (response.ok) {
        setShowModal(false);
        fetchEvents();
      }
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    try {
      await fetch(`/api/events/${eventId}`, { method: 'DELETE' });
      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  return (
    <div className="app-container">
      <h1>📅 Lịch công việc cá nhân</h1>
      <p className="employee-info">Nhân viên: {employeeId}</p>
      
      <button 
        className="btn-add-event"
        onClick={() => setShowModal(true)}
      >
        + Thêm công việc/sự kiện
      </button>

      {showModal && (
        <AddEventModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddEvent}
        />
      )}

      <EventList 
        events={events} 
        onDelete={handleDeleteEvent}
      />
    </div>
  );
}

export default App;
