import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navStyle = {
    position: 'fixed', top: 0, width: '100%', zIndex: 50,
    background: scrolled ? 'rgba(2,6,23,0.92)' : 'rgba(2,6,23,0.6)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    boxShadow: '0 25px 50px -12px rgba(99,102,241,0.1)',
    transition: 'background 0.3s',
  }

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <div
          onClick={() => { navigate('/'); setMobileOpen(false) }}
          style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.05em', color: '#6366f1', fontFamily: 'Plus Jakarta Sans, sans-serif', cursor: 'pointer' }}
        >
          Devlofox
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              style={({ isActive }) => ({
                color: isActive ? '#818cf8' : '#94a3b8',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontWeight: 600,
                textDecoration: 'none',
                borderBottom: isActive ? '2px solid #6366f1' : '2px solid transparent',
                paddingBottom: 4,
                transition: 'color 0.2s',
                fontSize: '0.95rem',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => navigate('/contact')}
            style={{
              background: 'var(--primary-fixed)', color: '#000',
              padding: '0.6rem 1.5rem', borderRadius: 999,
              fontWeight: 700, border: 'none', cursor: 'pointer',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              transition: 'transform 0.2s',
              fontSize: '0.9rem',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(0.96)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Start Project
          </button>
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'none' }}
            className="hamburger-btn"
          >
            <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(2,6,23,0.97)', backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem',
        }}>
          {[{ to: '/', label: 'Home' }, ...links, { to: '/contact', label: 'Contact' }].map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({
                color: isActive ? '#818cf8' : '#94a3b8',
                textDecoration: 'none', padding: '0.6rem 0',
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600,
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
