import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

// Modal dialog that lets a user sign in with username and password.
export default function LoginModal({ open, onClose }) {
  const { login } = useAuth()
  const [username, setUsername] = useState('John Doe')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to log in. Check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <h2>Log in</h2>
          <span />
        </div>
        <div className="modal-body">
          <h3 className="modal-welcome">Welcome to airbnb</h3>
          <form onSubmit={handleSubmit}>
            <input
              className="text-input"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              className="text-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="form-error">{error}</p>}
            <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
              {loading ? 'Logging in…' : 'Continue'}
            </button>
          </form>
          <p className="modal-hint">Demo account: John Doe / password123</p>
        </div>
      </div>
    </div>
  )
}
