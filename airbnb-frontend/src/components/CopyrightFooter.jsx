// Bottom strip of the footer: copyright, selectors and social links.
export default function CopyrightFooter() {
  return (
    <div className="copyright-footer">
      <div className="copyright-left">
        <span>© {new Date().getFullYear()} airbnb, Inc.</span>
        <span className="dot">·</span>
        <a href="#">Privacy</a>
        <span className="dot">·</span>
        <a href="#">Terms</a>
        <span className="dot">·</span>
        <a href="#">Sitemap</a>
      </div>
      <div className="copyright-right">
        <button className="selector-btn">🌐 English (US)</button>
        <button className="selector-btn">$ USD</button>
        <div className="social-links">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Twitter">𝕏</a>
          <a href="#" aria-label="Instagram">◎</a>
        </div>
      </div>
    </div>
  )
}
