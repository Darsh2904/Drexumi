import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../../lib/data'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#" className="nav-logo">
        <span className="nav-logo-text">DREXUMI</span>
      </a>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <button className="nav-cta" onClick={() => scrollTo('#contact')}>
        Start a Project
      </button>
    </nav>
  )
}
