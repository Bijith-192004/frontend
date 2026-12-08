import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No login token found. Please logout and login again as Admin.');
        setLoading(false);
        return;
      }

      const res = await axios.get('http://localhost:5000/api/bookings', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(Array.isArray(res.data) ? res.data : []);
      setError('');
    } catch (err) {
      console.error('Admin Fetch Error:', err);
      const status = err.response?.status || 'Network Error';
      const msg = err.response?.data?.message || err.message;
      setError(`Error (${status}): ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleConfirmBooking = async (bookingId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/confirm`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings((prev) =>
        prev.map((item) =>
          item._id === bookingId ? { ...item, status: 'Booked' } : item
        )
      );
    } catch (err) {
      console.error('Error confirming booking:', err);
      alert(err.response?.data?.message || 'Could not confirm booking.');
    }
  };

  const handleCancelBooking = async (booking) => {
    // Prevent cancelling already booked orders
    if (booking.status === 'Booked') {
      return;
    }

    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/bookings/${booking._id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings((prev) =>
        prev.map((item) =>
          item._id === booking._id ? { ...item, status: 'Cancelled' } : item
        )
      );
    } catch (err) {
      console.error('Error cancelling booking:', err);
      alert(err.response?.data?.message || 'Could not cancel booking.');
    }
  };

  const getStatusBadgeColor = (status) => {
    if (status === 'Booked') return '#27ae60';
    if (status === 'Cancelled') return '#e74c3c';
    return '#f39c12';
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#fff', backgroundColor: '#121826', minHeight: '85vh' }}>
        Loading Admin Panel...
      </div>
    );
  }

  return (
    <div style={{ padding: '30px 40px', backgroundColor: '#121826', minHeight: '85vh', color: '#fff' }}>
      <h2 style={{ color: '#f5b041', marginBottom: '10px' }}>Admin Panel</h2>
      <p style={{ color: '#aeb6bf', marginBottom: '30px' }}>
        Manage incoming catering orders, confirm bookings, or cancel pending orders.
      </p>

      {error && (
        <div style={{ backgroundColor: '#7f1d1d', color: '#fecaca', padding: '12px 16px', borderRadius: '6px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <div id="order-details" style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '20px', color: '#5dade2' }}>
          Order Details ({bookings.length})
        </h3>

        {bookings.length === 0 ? (
          <p style={{ color: '#cbd5e1' }}>No customer orders found yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #334155', color: '#f5b041' }}>
                  <th style={{ padding: '12px' }}>Customer</th>
                  <th style={{ padding: '12px' }}>Menu / Event</th>
                  <th style={{ padding: '12px' }}>Date & Time</th>
                  <th style={{ padding: '12px' }}>Guests</th>
                  <th style={{ padding: '12px' }}>Venue / Phone</th>
                  <th style={{ padding: '12px' }}>Total</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => {
                  const isBooked = booking.status === 'Booked';
                  return (
                    <tr key={booking._id} style={{ borderBottom: '1px solid #334155' }}>
                      <td style={{ padding: '12px' }}>
                        <div style={{ fontWeight: 'bold' }}>{booking.user?.name || 'Customer'}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{booking.user?.email}</div>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ fontWeight: 'bold' }}>
                          {booking.foodName || booking.food?.name || 'Catering Package'}
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{booking.eventType}</div>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <div>{booking.eventDate || 'N/A'}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{booking.eventTime}</div>
                      </td>
                      <td style={{ padding: '12px' }}>{booking.guestCount || booking.guests || '-'}</td>
                      <td style={{ padding: '12px' }}>
                        <div>{booking.venueAddress || booking.address || '-'}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{booking.phone}</div>
                      </td>
                      <td style={{ padding: '12px', color: '#2ecc71', fontWeight: 'bold' }}>
                        ₹{(booking.totalAmount || booking.totalPrice || 0).toLocaleString()}
                      </td>
                      <td style={{ padding: '12px' }}>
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
                      </td>
                      <td style={{ padding: '12px' }}>
                        {booking.status === 'Cancelled' ? (
                          <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>
                            ✕ Cancelled
                          </span>
                        ) : (
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {!isBooked ? (
                              <button
                                onClick={() => handleConfirmBooking(booking._id)}
                                style={{
                                  backgroundColor: '#2ecc71',
                                  color: '#fff',
                                  border: 'none',
                                  padding: '7px 12px',
                                  borderRadius: '5px',
                                  cursor: 'pointer',
                                  fontWeight: 'bold',
                                }}
                              >
                                Confirm Booking
                              </button>
                            ) : (
                              <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>
                                ✓ Booked
                              </span>
                            )}

                            <button
                              onClick={() => handleCancelBooking(booking)}
                              disabled={isBooked}
                              title={isBooked ? 'Booked orders cannot be cancelled' : 'Cancel this order'}
                              style={{
                                backgroundColor: '#e74c3c',
                                color: '#fff',
                                border: 'none',
                                padding: '7px 12px',
                                borderRadius: '5px',
                                fontWeight: 'bold',
                                opacity: isBooked ? 0.35 : 1,
                                filter: isBooked ? 'blur(0.6px)' : 'none',
                                cursor: isBooked ? 'not-allowed' : 'pointer',
                              }}
                            >
                              Cancel Order
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}