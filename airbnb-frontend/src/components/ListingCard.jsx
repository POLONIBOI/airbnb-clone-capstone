import { Link } from 'react-router-dom'
import Stars from './Stars.jsx'

// Horizontal card used on the Locations page: image left, details right.
export default function ListingCard({ listing }) {
  const amenities = (listing.amenities || []).slice(0, 4).join(' · ')

  return (
    <Link to={`/listing/${listing._id}`} className="listing-card">
      <div className="listing-card-image">
        <img src={listing.images?.[0]} alt={listing.title} loading="lazy" />
      </div>
      <div className="listing-card-body">
        <div className="listing-card-top">
          <span className="listing-type">
            {listing.type} in {listing.location}
          </span>
          <h3 className="listing-title">{listing.title}</h3>
          <div className="listing-divider" />
          <p className="listing-specs">
            {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} baths
          </p>
          {amenities && <p className="listing-amenities">{amenities}</p>}
        </div>
        <div className="listing-card-bottom">
          <Stars rating={listing.rating} reviews={listing.reviews} />
          <span className="listing-price">
            <strong>${listing.price}</strong> / night
          </span>
        </div>
      </div>
    </Link>
  )
}
