import { Link } from 'react-router-dom'

// Small inspiration card on the Home page that links to a filtered location.
export default function LocationCard({ name, image, distance }) {
  return (
    <Link to={`/location/${encodeURIComponent(name)}`} className="location-card">
      <div className="location-card-img">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="location-card-info">
        <span className="location-card-name">{name}</span>
        <span className="location-card-distance">{distance}</span>
      </div>
    </Link>
  )
}
