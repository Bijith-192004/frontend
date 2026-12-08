import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState(location.state?.food || null);
  const [eventType, setEventType] = useState('Marriage');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('12:00');
  const [guestCount, setGuestCount] = useState(50);
  const [phone, setPhone] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/foods');
        const list = Array.isArray(res.data) ? res.data : [];
        setFoods(list);
        if (!selectedFood && list.length > 0) {
          setSelectedFood(list[0]);
        }
      } catch (err) {
        console.error('Error loading menu options:', err);
      }
    };
    loadFoods();
  }, []);

  const handleMenuChange = (e) => {
    const found = foods.find((f) => f._id === e.target.value);
    if (found) setSelectedFood(found);
  };

  const pricePerPlate = Number(selectedFood?.price || 0);
  const guestsNum = Math.max(1, Number(guestCount) || 1);
  const estimatedTotal = pricePerPlate * guestsNum;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/bookings',
        {
          food: selectedFood?._id,
          foodName: selectedFood?.name || 'Catering Package',
          eventType,
          eventDate,
          eventTime,
          guestCount: guestsNum,
          guests: guestsNum,
          phone,
          venueAddress,
          address: venueAddress,
          totalAmount: estimatedTotal,
          totalPrice: estimatedTotal,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate('/my-bookings', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit your booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Reserve Your Date</span>
        <h2 className="page-title">Event Catering Booking</h2>
        <p className="page-subtitle">
          Fill in your event details below to place your catering request.
        </p>
      </div>

      <div className="booking-layout">
        <div className="panel-card">
          <h3 className="panel-heading">Event &amp; Venue Details</h3>

          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="booking-menu">
                Selected Menu Package
              </label>
              <select
                id="booking-menu"
                className="form-select"
                value={selectedFood?._id || ''}
                onChange={handleMenuChange}
              >
                {foods.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name} — ₹{item.price} / plate
                  </option>
                ))}
              </select>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="booking-event-type">
                  Occasion
                </label>
                <select
                  id="booking-event-type"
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
                <label className="form-label" htmlFor="booking-guests">
                  Number of Guests (Plates)
                </label>
                <input
                  id="booking-guests"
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
                <label className="form-label" htmlFor="booking-date">
                  Event Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  className="form-input"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="booking-time">
                  Serving Time
                </label>
                <input
                  id="booking-time"
                  type="time"
                  className="form-input"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="booking-phone">
                Contact Phone Number
              </label>
              <input
                id="booking-phone"
                type="tel"
                className="form-input"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="booking-venue">
                Venue / Delivery Address
              </label>
              <textarea
                id="booking-venue"
                className="form-textarea"
                placeholder="Auditorium name, street address, landmark, and city"
                value={venueAddress}
                onChange={(e) => setVenueAddress(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Submitting Booking...' : 'Confirm Booking Request'}
            </button>
          </form>
        </div>

        <aside className="panel-card">
          <h3 className="panel-heading">Booking Summary</h3>

          {selectedFood?.image && (
            <img
              src={selectedFood.image}
              alt={selectedFood.name}
              className="summary-img"
            />
          )}

          <h4 style={{ fontSize: '18px', marginBottom: '6px' }}>
            {selectedFood?.name || 'Catering Package'}
          </h4>
          <p className="menu-desc" style={{ marginBottom: '14px' }}>
            {selectedFood?.description}
          </p>

          <div className="summary-row">
            <span>Price per Plate</span>
            <span>₹{pricePerPlate.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Event Type</span>
            <span>{eventType}</span>
          </div>
          <div className="summary-row">
            <span>Event Date</span>
            <span>{eventDate || 'Not selected'}</span>
          </div>
          <div className="summary-row">
            <span>Guest Count</span>
            <span>{guestsNum} plates</span>
          </div>

          <div className="summary-total">
            <span>Estimated Total</span>
            <strong>₹{estimatedTotal.toLocaleString()}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}