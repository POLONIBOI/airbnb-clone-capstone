import { Link } from 'react-router-dom'
import LocationFilter from './LocationFilter.jsx'
import ProfileMenu from './ProfileMenu.jsx'

// Top navigation bar: logo, location search and the profile section.
export default function Header({ onLoginClick }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <svg viewBox="0 0 32 32" className="logo-icon" aria-hidden="true">
            <path d="M16 1C8.3 1 2 7.3 2 15c0 5.4 3 10.1 7.5 12.5L16 31l6.5-3.5C27 25.1 30 20.4 30 15 30 7.3 23.7 1 16 1zm0 6c2 0 3.5 1.6 4.6 4 1.3 2.8 2.4 5.7 2.4 7.7 0 2.4-1.8 4.3-4.2 4.3-1.3 0-2.2-.7-2.8-1.6-.6.9-1.5 1.6-2.8 1.6-2.4 0-4.2-1.9-4.2-4.3 0-2 1.1-4.9 2.4-7.7C12.5 8.6 14 7 16 7z" />
          </svg>
          <span className="logo-text">airbnb</span>
        </Link>

        <div className="header-search">
          <span className="header-search-label">Where to?</span>
          <LocationFilter variant="pill" />
          <span className="header-search-icon">🔍</span>
        </div>

        <div className="header-right">
          <Link to="/locations" className="header-link">Become a host</Link>
          <ProfileMenu onLoginClick={onLoginClick} />
        </div>
      </div>
    </header>
  )
}
