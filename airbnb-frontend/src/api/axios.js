import axios from 'axios'

// Base URL comes from the environment, falling back to the local backend.
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL
})

// Attach the bearer token (if present) to every outgoing request.
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('user')
  if (stored) {
    const { token } = JSON.parse(stored)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

export default api
