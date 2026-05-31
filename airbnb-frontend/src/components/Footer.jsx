import CopyrightFooter from './CopyrightFooter.jsx'

// Footer link columns grouped into four sections.
const columns = [
  {
    title: 'Support',
    links: ['Help Center', 'AirCover', 'Anti-discrimination', 'Disability support', 'Cancellation options']
  },
  {
    title: 'Hosting',
    links: ['Airbnb your home', 'AirCover for Hosts', 'Hosting resources', 'Community forum', 'Hosting responsibly']
  },
  {
    title: 'Airbnb',
    links: ['Newsroom', 'New features', 'Careers', 'Investors', 'Gift cards']
  },
  {
    title: 'Community',
    links: ['Diversity & Belonging', 'Accessibility', 'Airbnb Associates', 'Frontline Stays', 'Guest referrals']
  }
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        {columns.map((col) => (
          <div className="footer-column" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <CopyrightFooter />
    </footer>
  )
}
