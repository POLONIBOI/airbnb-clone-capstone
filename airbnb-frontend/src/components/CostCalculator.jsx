import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext.jsx'
import Stars from './Stars.jsx'

// Counts the whole nights between two date strings.
function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diff = (end - start) / (1000 * 60 * 60 * 24)
  return diff > 0 ? Math.round(diff) : 0
}

// Sticky booking card that prices a stay and creates a reservation.
export default function CostCalculator({ listing, onLoginRequired }) {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const nights = nightsBetween(checkIn, checkOut)

  // Recompute the price breakdown whenever the inputs change.
  const breakdown = useMemo(() => {
    const subtotal = listing.price * nights
    const weeklyDiscount =
      nights >= 7 && listing.weeklyDiscount
        ? Math.round((subtotal * listing.weeklyDiscount) / 100)
        : 0
    const cleaningFee = listing.cleaningFee || 0
    const serviceFee = listing.serviceFee || 0
    const occupancyTaxes = listing.occupancyTaxes || 0
    const total = subtotal - weeklyDiscount + cleaningFee + serviceFee + occupancyTaxes
    return { subtotal, weeklyDiscount, cleaningFee, serviceFee, occupancyTaxes, total }
  }, [listing, nights])

  const handleReserve = async () => {
    setStatus(null)
    if (!user) {
      onLoginRequired?.()
      return
    }
    if (nights <= 0) {
      setStatus({ type: 'error', msg: 'Please choose valid check-in and check-out dates.' })
      return
    }
    setSubmitting(true)
    try {
      await api.post('/api/reservations', {
        accommodationId: listing._id,
        checkIn,
        checkOut,
        guests
      })
      setStatus({ type: 'success', msg: 'Reservation confirmed! View it in your profile.' })
      setTimeout(() => navigate('/reservations'), 1200)
    } catch (err) {
      setStatus({
        type: 'error',
        msg: err.response?.data?.message || 'Could not create the reservation.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="calculator">
      <div className="calculator-head">
        <span className="calculator-price">
          <strong>${listing.price}</strong> night
        </span>
        <Stars rating={listing.rating} reviews={listing.reviews} />
      </div>

      <div className="calculator-dates">
        <label className="date-field">
          <span>CHECK-IN</span>
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </label>
        <label className="date-field">
          <span>CHECKOUT</span>
          <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </label>
      </div>
      <label className="guest-field">
        <span>GUESTS</span>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
          {Array.from({ length: listing.guests || 1 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} guest{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </label>

      <button className="btn btn-primary btn-block" onClick={handleReserve} disabled={submitting}>
        {submitting ? 'Reserving…' : 'Reserve'}
      </button>

      {nights > 0 && (
        <div className="calculator-breakdown">
          <p className="charge-note">You won't be charged yet</p>
          <div className="charge-row">
            <span className="charge-link">
              ${listing.price} × {nights} nights
            </span>
            <span>${breakdown.subtotal}</span>
          </div>
          {breakdown.weeklyDiscount > 0 && (
            <div className="charge-row discount">
              <span className="charge-link">Weekly discount ({listing.weeklyDiscount}%)</span>
              <span>-${breakdown.weeklyDiscount}</span>
            </div>
          )}
          <div className="charge-row">
            <span className="charge-link">Cleaning fee</span>
            <span>${breakdown.cleaningFee}</span>
          </div>
          <div className="charge-row">
            <span className="charge-link">Service fee</span>
            <span>${breakdown.serviceFee}</span>
          </div>
          <div className="charge-row">
            <span className="charge-link">Occupancy taxes</span>
            <span>${breakdown.occupancyTaxes}</span>
          </div>
          <div className="charge-total">
            <span>Total</span>
            <span>${breakdown.total}</span>
          </div>
        </div>
      )}

      {status && (
        <p className={status.type === 'error' ? 'form-error' : 'form-success'}>{status.msg}</p>
      )}
    </div>
  )
}
