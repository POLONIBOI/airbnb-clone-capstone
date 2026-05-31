import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Logo from './Logo';

// Top navigation bar shown on every page.
export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the dropdown when clicking outside of it.
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Logo />

        {isAuthenticated && (
          <nav className="header-nav">
            <NavLink to="/dashboard" className="nav-link">
              Listings
            </NavLink>
            <NavLink to="/create" className="nav-link">
              Add listing
            </NavLink>
            <NavLink to="/reservations" className="nav-link">
              Reservations
            </NavLink>
          </nav>
        )}

        <div className="header-right">
          {isAuthenticated ? (
            <div className="user-menu" ref={menuRef}>
              <button
                type="button"
                className="user-btn"
                onClick={() => setMenuOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={menuOpen}
              >
                <span className="user-greeting">Hi, {user?.username}</span>
                <span className="user-avatar">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
              </button>

              {menuOpen && (
                <div className="dropdown" role="menu">
                  <Link
                    to="/reservations"
                    className="dropdown-item"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    View reservations
                  </Link>
                  <Link
                    to="/create"
                    className="dropdown-item"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    Create listing
                  </Link>
                  <div className="dropdown-divider" />
                  <button
                    type="button"
                    className="dropdown-item dropdown-button"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="become-host">
              Become a host
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
