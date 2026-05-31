import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext.jsx'

// Formats an ISO date string into a short readable form.
function formatDate(value) {
  if (!value) return '—'
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

// Table of the current user's reservations.
export default function Reservations() {
  const { user } = useAuth()
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }
    api
      .get('/api/reservations/user')
      .then(({ data }) => setReservations(data))
      .catch(() => setReservations([]))
      .finally(() => setLoading(false))
  }, [user])

  if (!user) {
    return (
      <div className="page-pad">
        <h1>Your reservations</h1>
        <p className="muted">Please log in to view your reservations.</p>
      </div>
    )
  }

  return (
    <div className="page-pad reservations-page">
      <h1>Your reservations</h1>
      {loading ? (
        <p className="muted">Loading reservations…</p>
      ) : reservations.length === 0 ? (
        <p className="muted">
          You have no reservations yet. <Link to="/locations">Find a stay</Link>.
        </p>
      ) : (
        <div className="table-wrap">
          <table className="reservations-table">
            <thead>
              <tr>
                <th>Stay</th>
                <th>Location</th>
                <th>Check-in</th>
                <th>Checkout</th>
                <th>Guests</th>
                <th>Nights</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r._id}>
                  <td className="cell-stay">
                    {r.image && <img src={r.image} alt={r.accommodationTitle} />}
                    <span>{r.accommodationTitle}</span>
                  </td>
                  <td>{r.location}</td>
                  <td>{formatDate(r.checkIn)}</td>
                  <td>{formatDate(r.checkOut)}</td>
                  <td>{r.guests}</td>
                  <td>{r.nights}</td>
                  <td>${r.totalPrice}</td>
                  <td>
                    <span className={`badge badge-${(r.status || 'confirmed').toLowerCase()}`}>
                      {r.status || 'confirmed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
