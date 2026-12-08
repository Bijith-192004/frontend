import { useEffect, useState } from 'react';
import axios from 'axios';

export default function MyBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/bookings/my-bookings', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Error fetching my bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBookings();
  }, []);

  const getStatusBadgeColor = (status) => {
    if (status === 'Booked') return '#27ae60';
    if (status === 'Cancelled') return '#e74c3c';
    return '#f39c12';
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#fff', backgroundColor: '#121826', minHeight: '85vh' }}>
        Loading your bookings...
      </div>
    );
  }

  return (
    <div style={{ padding: '30px 40px', backgroundColor: '#121826', minHeight: '85vh', color: '#fff' }}>
      <h2 style={{ color: '#f5b041', textAlign: 'center', marginBottom: '25px' }}>
        My Event Bookings
      </h2>

      {bookings.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#cbd5e1' }}>
          You have not booked any events yet.
        </p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', maxWidth: '1100px', margin: '0 auto' }}>
          {bookings.map((booking) => (
            <div
              key={booking._id}
              style={{
                backgroundColor: '#1e293b',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #334155',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ color: '#5dade2', margin: 0, fontSize: '18px' }}>
                  {booking.food?.name || booking.foodName || 'Catering Package'}
                </h3>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: getStatusBadgeColor(booking.status),
                    color: '#fff',
                  }}
                >
                  {booking.status || 'Pending'}
                </span>
              </div>

              <p style={{ margin: '6px 0', color: '#e2e8f0' }}>
                <strong>Event:</strong> {booking.eventType}
              </p>
              <p style={{ margin: '6px 0', color: '#e2e8f0' }}>
                <strong>Date & Time:</strong> {booking.eventDate} {booking.eventTime ? `at ${booking.eventTime}` : ''}
              </p>
              <p style={{ margin: '6px 0', color: '#e2e8f0' }}>
                <strong>Guests:</strong> {booking.guestCount || booking.guests} plates
              </p>
              <p style={{ margin: '6px 0', color: '#e2e8f0' }}>
                <strong>Venue:</strong> {booking.venueAddress || booking.address}
              </p>
              <p style={{ margin: '10px 0 0', color: '#2ecc71', fontWeight: 'bold' }}>
                Total: ₹{(booking.totalAmount || booking.totalPrice || 0).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}