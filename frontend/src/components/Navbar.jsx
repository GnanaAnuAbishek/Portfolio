import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="nav-wrap">
      <Link className="nav-brand" to="/">Gnana Anu Abishek</Link>
      <nav className="nav-pill" aria-label="Main navigation">
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
          {links.map(({ label, path }) => (
            <NavLink
              to={path}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              key={path}
              onClick={() => setMenuOpen(false)}
            >
              {location.pathname === path && <span className="nav-dot" />}
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
