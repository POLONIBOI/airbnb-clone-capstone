import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import LocationCard from '../components/LocationCard.jsx'

// Curated imagery for the inspiration cards keyed by seeded location names.
const LOCATION_IMAGES = {
  'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=70',
  'Cape Town': 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&q=70',
  Aspen: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=600&q=70',
  Paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=70',
  London: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=70',
  Tokyo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=70'
}
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=70'

const EXPERIENCES = [
  {
    title: 'Things to do on your trip',
    label: 'Experiences',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=70'
  },
  {
    title: 'Things to do at home',
    label: 'Online Experiences',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=70'
  }
]

// Tab content for the "Inspiration for future getaways" section.
const GETAWAY_TABS = {
  Destinations: ['New York', 'Cape Town', 'Aspen', 'Paris', 'London', 'Tokyo', 'Barcelona', 'Rome'],
  'Unique stays': ['Cabins', 'Treehouses', 'Tiny homes', 'Beachfront', 'Lakefront', 'Castles'],
  Categories: ['Amazing pools', 'Design', 'Trending', 'OMG!', 'Arctic', 'Camping'],
  'Things to do': ['Hiking', 'City tours', 'Cooking classes', 'Surfing', 'Wine tasting']
}

export default function Home() {
  const [locations, setLocations] = useState([])
  const [activeTab, setActiveTab] = useState('Destinations')

  useEffect(() => {
    api
      .get('/api/accommodations/locations')
      .then(({ data }) => setLocations(data))
      .catch(() => setLocations(Object.keys(LOCATION_IMAGES)))
  }, [])

  return (
    <div className="home">
      {/* Hero banner with call-to-action */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Not sure where to go? Perfect.</h1>
          <p>Discover stays and experiences around the world, picked just for you.</p>
          <Link to="/locations" className="btn btn-light btn-lg">
            I'm flexible
          </Link>
        </div>
      </section>

      {/* Inspiration for your next trip */}
      <section className="section">
        <h2 className="section-title">Inspiration for your next trip</h2>
        <div className="location-grid">
          {locations.map((name) => (
            <LocationCard
              key={name}
              name={name}
              image={LOCATION_IMAGES[name] || FALLBACK_IMAGE}
              distance={`${Math.floor(Math.random() * 600) + 50} km away`}
            />
          ))}
        </div>
      </section>

      {/* Discover Airbnb Experiences */}
      <section className="section">
        <h2 className="section-title">Discover Airbnb Experiences</h2>
        <div className="experience-grid">
          {EXPERIENCES.map((exp) => (
            <div
              className="experience-card"
              key={exp.title}
              style={{ backgroundImage: `url(${exp.image})` }}
            >
              <div className="experience-inner">
                <span className="experience-label">{exp.label}</span>
                <h3>{exp.title}</h3>
                <button className="btn btn-light">Explore</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop Airbnb gift cards */}
      <section className="section">
        <div className="shop-card">
          <div className="shop-text">
            <h2>Shop Airbnb gift cards</h2>
            <p>Give the gift of unforgettable stays and experiences anywhere airbnb is available.</p>
            <button className="btn btn-dark">Learn more</button>
          </div>
          <div className="shop-image">
            <img
              src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=700&q=70"
              alt="Gift card"
            />
          </div>
        </div>
      </section>

      {/* Inspiration for future getaways with tabs */}
      <section className="section">
        <h2 className="section-title">Inspiration for future getaways</h2>
        <div className="getaway-tabs">
          {Object.keys(GETAWAY_TABS).map((tab) => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <ul className="getaway-list">
          {GETAWAY_TABS[activeTab].map((item) => (
            <li key={item}>
              {activeTab === 'Destinations' ? (
                <Link to={`/location/${encodeURIComponent(item)}`}>{item}</Link>
              ) : (
                <span>{item}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
