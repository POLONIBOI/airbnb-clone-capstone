import { Link } from 'react-router-dom';

// Airbnb-style brand mark in Rausch red.
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Home">
      <svg
        className="logo-icon"
        viewBox="0 0 32 32"
        role="presentation"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="#FF385C"
          d="M16 1c-3 0-5 2.3-6.8 6C7 11.5 4 17 2.6 20.2 1.6 22.6 2.2 25 4 26.4 5.7 27.7 8 27.6 9.8 26.2 11.4 25 13.6 22.5 16 22.5s4.6 2.5 6.2 3.7c1.8 1.4 4.1 1.5 5.8.2 1.8-1.4 2.4-3.8 1.4-6.2C28 17 25 11.5 22.8 7 21 3.3 19 1 16 1zm0 2.6c1.6 0 3.1 1.7 4.6 4.7 2.2 4.4 5.1 9.8 6.4 12.8.5 1.2.3 2.2-.5 2.8-.8.6-1.9.6-2.8-.1C21.8 22.3 19.4 19.9 16 19.9s-5.8 2.4-7.7 3.9c-.9.7-2 .7-2.8.1-.8-.6-1-1.6-.5-2.8 1.3-3 4.2-8.4 6.4-12.8C12.9 5.3 14.4 3.6 16 3.6z"
        />
      </svg>
      <span className="logo-text">airbnb</span>
    </Link>
  );
}
