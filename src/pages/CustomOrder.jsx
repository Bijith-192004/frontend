import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function CustomOrder() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Marriage');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('12:00');
  const [guestCount, setGuestCount] = useState(50);
  const [venueAddress, setVenueAddress] = useState('');
  const [customMenuDetails, setCustomMenuDetails] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!user && !token) {
      navigate('/login', { replace: true });
      return;
    }
    if (user?.role === 'admin') {
      navigate('/admin', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const guests = Math.max(1, Number(guestCount) || 1);
    const trimmedDetails = customMenuDetails.trim();

    setSubmitting(true);
    try {
      await axios.post(
        'http://localhost:5000/api/bookings',
        {
          customerName: customerName.trim(),
          phone: phone.trim(),
          eventType,
          eventDate,
          eventTime,
          guestCount: guests,
          quantity: guests,
          venueAddress: venueAddress.trim(),
          isCustomOrder: true,
          customMenuDetails: trimmedDetails,
          foodName: `Custom Order: ${trimmedDetails.slice(0, 60)}`,
          packageName: `Custom Order: ${trimmedDetails.slice(0, 60)}`,
          notes: trimmedDetails,
          pricePerPlate: 0,
          totalAmount: 0,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      navigate('/my-bookings', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Could not submit custom order.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Tailored For Your Occasion</span>
        <h2 className="page-title">Custom Food Order</h2>
        <p className="page-subtitle">
          Need a specific combination of dishes, extra starters, or dietary adjustments? Write your exact requirements below.
        </p>
      </div>

      <div className="panel-card stagger-item" style={{ maxWidth: '780px', margin: '0 auto' }}>
        <h3 className="panel-heading">Describe Your Custom Menu &amp; Event</h3>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="custom-food-box">
              Food Details &amp; Dishes Needed
            </label>
            <textarea
              id="custom-food-box"
              className="form-textarea"
              style={{ minHeight: '140px' }}
              placeholder={
                'Example: Sadhya rice with avial, olan, thoran, sambar, payasam + 60 chicken biryani packets, parotta with beef roast, and vanilla ice cream...'
              }
              value={customMenuDetails}
              onChange={(e) => setCustomMenuDetails(e.target.value)}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="custom-name">
                Your Name
              </label>
              <input
                id="custom-name"
                type="text"
                className="form-input"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custom-phone">
                Phone Number
              </label>
              <input
                id="custom-phone"
                type="tel"
                className="form-input"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="custom-event-type">
                Occasion
              </label>
              <select
                id="custom-event-type"
                className="form-select"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
              >
                <option value="Marriage">Marriage / Wedding</option>
                <option value="Reception">Reception</option>
                <option value="Birthday Party">Birthday Party</option>
                <option value="Housewarming">Housewarming</option>
                <option value="Family Function">Family Function</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custom-guests">
                Approximate Guest Count
              </label>
              <input
                id="custom-guests"
                type="number"
                min="1"
                className="form-input"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="custom-date">
                Event Date
              </label>
              <input
                id="custom-date"
                type="date"
                className="form-input"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custom-time">
                Serving Time
              </label>
              <input
                id="custom-time"
                type="time"
                className="form-input"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="custom-venue">
              Venue / Delivery Address
            </label>
            <textarea
              id="custom-venue"
              className="form-textarea"
              placeholder="Auditorium name, street address, landmark, and city"
              value={venueAddress}
              onChange={(e) => setVenueAddress(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Submitting Custom Order...' : 'Submit Custom Order'}
          </button>
        </form>
      </div>
    </div>
  );
}