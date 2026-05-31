import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import LoginModal from './components/LoginModal.jsx'
import Home from './pages/Home.jsx'
import Locations from './pages/Locations.jsx'
import ListingDetails from './pages/ListingDetails.jsx'
import Reservations from './pages/Reservations.jsx'

export default function App() {
  // The login modal lives at the top level so any page can open it.
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <div className="app">
      <Header onLoginClick={() => setLoginOpen(true)} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/location/:name" element={<Locations />} />
          <Route
            path="/listing/:id"
            element={<ListingDetails onLoginRequired={() => setLoginOpen(true)} />}
          />
          <Route path="/reservations" element={<Reservations />} />
        </Routes>
      </main>
      <Footer />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  )
}
