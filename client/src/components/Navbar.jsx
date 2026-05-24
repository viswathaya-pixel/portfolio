import { useState, useEffect } from 'react'
import { FiMenu, FiX, FiCode } from 'react-icons/fi'
import './Navbar.css'

const NAV_LINKS = [
  { id: 'about',          label: 'About' },
  { id: 'skills',         label: 'Skills' },
  { id: 'projects',       label: 'Projects' },
  { id: 'experience',     label: 'Experience' },
  { id: 'education',      label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact',        label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId]     = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      // Scroll-spy
      const sections = NAV_LINKS.map(l => document.getElementById(l.id)).filter(Boolean)
      let current = ''
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id
      })
      setActiveId(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#hero" className="navbar__logo" onClick={e => { e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}) }}>
          <span className="navbar__logo-icon"><FiCode /></span>
          <span className="navbar__logo-text">Thaya<span>Viswa</span></span>
        </a>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              className={`navbar__link ${activeId === id ? 'active' : ''}`}
              onClick={() => scrollTo(id)}
              id={`nav-${id}`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="mailto:viswathaya@gmail.com"
          className="btn btn-primary navbar__cta"
          id="navbar-hire-btn"
        >
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle navigation"
          id="navbar-hamburger"
        >
          {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(({ id, label }) => (
          <button
            key={id}
            className={`navbar__mobile-link ${activeId === id ? 'active' : ''}`}
            onClick={() => scrollTo(id)}
          >
            {label}
          </button>
        ))}
        <a href="mailto:viswathaya@gmail.com" className="btn btn-primary" style={{marginTop:'0.5rem'}}>
          Hire Me
        </a>
      </div>
    </header>
  )
}
