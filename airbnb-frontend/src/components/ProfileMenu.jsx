import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Avatar button with a dropdown that adapts to the logged-in state.
export default function ProfileMenu({ onLoginClick }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

  // Close the dropdown when clicking anywhere outside of it.
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="profile-menu" ref={ref}>
      <button className="profile-btn" onClick={() => setOpen((o) => !o)}>
        <span className="profile-burger">☰</span>
        <span className="profile-avatar">{user ? user.username.charAt(0) : '👤'}</span>
      </button>

      {open && (
        <div className="profile-dropdown">
          {user ? (
            <>
              <div className="dropdown-name">Hi, {user.username}</div>
              <button
                className="dropdown-item"
                onClick={() => {
                  setOpen(false)
                  navigate('/reservations')
                }}
              >
                View reservations
              </button>
              <div className="dropdown-divider" />
              <button
                className="dropdown-item"
                onClick={() => {
                  setOpen(false)
                  logout()
                  navigate('/')
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <button
              className="dropdown-item bold"
              onClick={() => {
                setOpen(false)
                onLoginClick()
              }}
            >
              Login
            </button>
          )}
        </div>
      )}
    </div>
  )
}
