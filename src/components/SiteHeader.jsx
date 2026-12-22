import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Meals', to: '/meals' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)
  const navigationPanelRef = useRef(null)

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)
    navigationPanelRef.current?.querySelector('a')?.focus()

    return () => document.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Primary navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          IVORY CUISINE
        </Link>

        <button
          ref={menuToggleRef}
          className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          ref={navigationPanelRef}
          className={`navigation-panel${isMenuOpen ? ' is-open' : ''}`}
          id="primary-menu"
        >
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link className="reserve-button" to="/contact" onClick={closeMenu}>
            Reserve a Table
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default SiteHeader
