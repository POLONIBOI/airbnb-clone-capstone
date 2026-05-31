import { useEffect, useState } from 'react';
import api from '../api/axios';
import Spinner from '../components/Spinner';

const PLACEHOLDER = 'https://placehold.co/200x200?text=Stay';

// Formats an ISO date string into a short readable date.
function formatDate(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

// Shows reservations for the logged-in host's listings.
export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get('/api/reservations/host');
        if (active) setReservations(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || 'Could not load reservations.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Spinner label="Loading reservations..." />;

  return (
    <div className="page">
      <h1 className="page-title">Reservations</h1>
      <p className="page-subtitle">Upcoming and past bookings for your listings.</p>

      {error && <div className="alert alert-error">{error}</div>}

      {!error && reservations.length === 0 && (
        <div className="empty-state">
          <h2>No reservations yet</h2>
          <p>When guests book your listings, their reservations will show up here.</p>
        </div>
      )}

      {reservations.length > 0 && (
        <div className="reservation-list">
          {reservations.map((r) => (
            <article key={r._id} className="reservation-card">
              <img
                className="reservation-image"
                src={r.image || PLACEHOLDER}
                alt={r.accommodationTitle}
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER;
                }}
              />
              <div className="reservation-body">
                <div className="reservation-head">
                  <h3>{r.accommodationTitle}</h3>
                  {r.status && (
                    <span className={`status-pill status-${String(r.status).toLowerCase()}`}>
                      {r.status}
                    </span>
                  )}
                </div>
                <p className="reservation-location">{r.location}</p>
                <div className="reservation-meta">
                  <span>
                    {formatDate(r.checkIn)} → {formatDate(r.checkOut)}
                  </span>
                  <span>
                    {r.nights} night{r.nights === 1 ? '' : 's'}
                  </span>
                  <span>
                    {r.guests} guest{r.guests === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
              <div className="reservation-total">
                <span className="reservation-total-amount">${r.totalPrice}</span>
                <span className="reservation-total-label">total</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
