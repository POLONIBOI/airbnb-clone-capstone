import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

// Search/dropdown control used in the header and on the Locations page.
export default function LocationFilter({ value, onChange, variant = 'pill' }) {
  const [locations, setLocations] = useState([])
  const navigate = useNavigate()

  // Load the distinct locations once when the control mounts.
  useEffect(() => {
    let active = true
    api
      .get('/api/accommodations/locations')
      .then(({ data }) => {
        if (active) setLocations(data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleChange = (e) => {
    const next = e.target.value
    if (onChange) {
      onChange(next)
    } else if (next) {
      // When used standalone (header) navigate to the location page.
      navigate(`/location/${encodeURIComponent(next)}`)
    }
  }

  return (
    <select
      className={variant === 'pill' ? 'location-filter-pill' : 'location-filter-select'}
      value={value || ''}
      onChange={handleChange}
    >
      <option value="">{variant === 'pill' ? 'Anywhere' : 'All locations'}</option>
      {locations.map((loc) => (
        <option key={loc} value={loc}>
          {loc}
        </option>
      ))}
    </select>
  )
}
