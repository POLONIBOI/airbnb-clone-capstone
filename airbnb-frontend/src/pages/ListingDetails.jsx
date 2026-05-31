import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import ImageGallery from '../components/ImageGallery.jsx'
import CostCalculator from '../components/CostCalculator.jsx'
import Stars from '../components/Stars.jsx'

// Human-friendly labels for the detailed rating categories.
const RATING_LABELS = {
  cleanliness: 'Cleanliness',
  communication: 'Communication',
  checkIn: 'Check-in',
  accuracy: 'Accuracy',
  location: 'Location',
  value: 'Value'
}

export default function ListingDetails({ onLoginRequired }) {
  const { id } = useParams()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    api
      .get(`/api/accommodations/${id}`)
      .then(({ data }) => setListing(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="muted page-pad">Loading…</p>
  if (error || !listing) return <p className="muted page-pad">Accommodation not found.</p>

  const specificRatings = listing.specificRatings || {}

  return (
    <div className="details-page">
      {/* Heading and subheading */}
      <header className="details-header">
        <h1>
          {listing.type} in {listing.location}
        </h1>
        <div className="details-subheading">
          <Stars rating={listing.rating} reviews={listing.reviews} />
          <span className="dot">·</span>
          <span className="underline">{listing.location}</span>
        </div>
      </header>

      <ImageGallery images={listing.images} title={listing.title} />

      <div className="details-body">
        {/* Left column: static information sections */}
        <div className="details-main">
          <section className="info-block">
            <div className="info-head">
              <h2>
                {listing.title} hosted by {listing.host}
              </h2>
              <p className="info-specs">
                {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} baths
              </p>
            </div>
            <div className="host-avatar">{(listing.host || 'H').charAt(0)}</div>
          </section>

          {(listing.enhancedCleaning || listing.selfCheckIn) && (
            <section className="info-block highlights">
              {listing.enhancedCleaning && (
                <div className="highlight">
                  <span className="highlight-icon">🧼</span>
                  <div>
                    <strong>Enhanced Clean</strong>
                    <p>This host committed to airbnb's enhanced cleaning process.</p>
                  </div>
                </div>
              )}
              {listing.selfCheckIn && (
                <div className="highlight">
                  <span className="highlight-icon">🔑</span>
                  <div>
                    <strong>Self check-in</strong>
                    <p>Check yourself in with the keypad.</p>
                  </div>
                </div>
              )}
            </section>
          )}

          <section className="info-block">
            <h2>About this place</h2>
            <p className="description">{listing.description}</p>
          </section>

          <section className="info-block">
            <h2>Where you'll sleep</h2>
            <div className="sleep-card">
              <span className="sleep-icon">🛏️</span>
              <strong>{listing.bedrooms} bedroom{listing.bedrooms > 1 ? 's' : ''}</strong>
              <span className="muted">Comfortable beds for up to {listing.guests} guests</span>
            </div>
          </section>

          <section className="info-block">
            <h2>What this place offers</h2>
            <div className="amenities-grid">
              {(listing.amenities || []).map((a) => (
                <div className="amenity" key={a}>
                  <span className="amenity-check">✓</span> {a}
                </div>
              ))}
            </div>
          </section>

          <section className="info-block">
            <h2>7 nights in {listing.location}</h2>
            <p className="muted">
              Settle in for a week-long escape and unlock a {listing.weeklyDiscount}% weekly
              discount on your stay in {listing.location}.
            </p>
          </section>

          {/* Reviews built from the detailed rating categories */}
          <section className="info-block">
            <h2>
              <Stars rating={listing.rating} showCount={false} /> {listing.reviews} reviews
            </h2>
            <div className="ratings-grid">
              {Object.entries(RATING_LABELS).map(([key, label]) => (
                <div className="rating-row" key={key}>
                  <span>{label}</span>
                  <span className="rating-bar">
                    <span
                      className="rating-fill"
                      style={{ width: `${((specificRatings[key] || 0) / 5) * 100}%` }}
                    />
                  </span>
                  <span className="rating-num">
                    {Number(specificRatings[key] || 0).toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="info-block">
            <h2>Hosted by {listing.host}</h2>
            <div className="host-details">
              <div className="host-avatar lg">{(listing.host || 'H').charAt(0)}</div>
              <div>
                <p className="muted">Superhost · {listing.reviews} reviews</p>
                <p>
                  {listing.host} is committed to providing a great stay with quick communication
                  and a smooth check-in.
                </p>
              </div>
            </div>
          </section>

          <section className="info-block rules-block">
            <div className="rules-col">
              <h3>House rules</h3>
              <ul>
                <li>Check-in after 3:00 PM</li>
                <li>Checkout before 11:00 AM</li>
                <li>{listing.guests} guests maximum</li>
                <li>No parties or events</li>
              </ul>
            </div>
            <div className="rules-col">
              <h3>Health &amp; safety</h3>
              <ul>
                <li>{listing.enhancedCleaning ? 'Enhanced cleaning practices' : 'Standard cleaning'}</li>
                <li>Smoke alarm installed</li>
                <li>Carbon monoxide alarm</li>
                <li>Security deposit may apply</li>
              </ul>
            </div>
            <div className="rules-col">
              <h3>Cancellation policy</h3>
              <ul>
                <li>Free cancellation within 48 hours</li>
                <li>Review the host's full policy before booking</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Right column: sticky cost calculator */}
        <aside className="details-aside">
          <CostCalculator listing={listing} onLoginRequired={onLoginRequired} />
        </aside>
      </div>
    </div>
  )
}
