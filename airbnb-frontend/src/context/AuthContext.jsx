import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

// Provides the logged-in user across the app and persists the session.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Restore any previously saved session on first load.
  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  const login = async (username, password) => {
    const { data } = await api.post('/api/users/login', { username, password })
    setUser(data)
    localStorage.setItem('user', JSON.stringify(data))
    return data
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Convenience hook for consuming the auth context.
export function useAuth() {
  return useContext(AuthContext)
}
