import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import ListingCard from '../components/ListingCard.jsx'
import LocationFilter from '../components/LocationFilter.jsx'

// Browse page: a location filter and a list of matching accommodations.
export default function Locations() {
  const { name } = useParams()
  const [selected, setSelected] = useState(name ? decodeURIComponent(name) : '')
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)

  // Keep the selected filter in sync with the route parameter.
  useEffect(() => {
    setSelected(name ? decodeURIComponent(name) : '')
  }, [name])

  // Fetch listings whenever the chosen location changes.
  useEffect(() => {
    setLoading(true)
    const params = selected ? { location: selected } : {}
    api
      .get('/api/accommodations', { params })
      .then(({ data }) => setListings(data))
      .catch(() => setListings([]))
      .finally(() => setLoading(false))
  }, [selected])

  return (
    <div className="locations-page">
      <div className="locations-toolbar">
        <span className="toolbar-label">Filter by location</span>
        <LocationFilter variant="select" value={selected} onChange={setSelected} />
      </div>

      <h1 className="locations-heading">
        {listings.length} {listings.length === 1 ? 'stay' : 'stays'}
        {selected ? ` in ${selected}` : ' available'}
      </h1>

      {loading ? (
        <p className="muted">Loading stays…</p>
      ) : listings.length === 0 ? (
        <p className="muted">No accommodations found for this location.</p>
      ) : (
        <div className="listing-list">
          {listings.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  )
}
