import { Link } from 'react-router-dom'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="footer-logo" to="/">IVORY CUISINE</Link>
          <p>
            A welcoming dining destination in Abuja, Nigeria, offering delicious meals and an enjoyable restaurant experience.
          </p>
        </div>

        <div className="footer-column">
          <h2>Quick Links</h2>
          <nav aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/meals">Meals</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-column" id="contact">
          <h2>Contact Information</h2>
          <address>
            <a href="tel:09067247221">09067247221</a>
            <a href="mailto:info@ivorycuisine.org">info@ivorycuisine.org</a>
            <span>Abuja, Nigeria</span>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} IVORY CUISINE. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default SiteFooter
