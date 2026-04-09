import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer style={{ background: '#020617', padding: '3rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
        <div>
          <div
            onClick={() => navigate('/')}
            style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f1f5f9', fontFamily: 'Plus Jakarta Sans, sans-serif', cursor: 'pointer', marginBottom: '0.75rem' }}
          >
            Devlofox
          </div>
          <p style={{ color: '#64748b', fontSize: '0.875rem', maxWidth: 280, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Engineering growth through premium digital experiences.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
          {['Privacy Policy', 'Terms of Service', 'LinkedIn', 'Dribbble'].map(l => (
            <a key={l} href="#" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 500, transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
              onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
            >{l}</a>
          ))}
          <span onClick={() => navigate('/contact')} style={{ color: '#64748b', fontSize: '0.875rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 500, cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
            onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
          >Contact</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['public', 'share'].map(icon => (
            <a key={icon} href="#" style={{ color: '#6366f1', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#818cf8'}
              onMouseLeave={e => e.currentTarget.style.color = '#6366f1'}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 24 }}>{icon}</span>
            </a>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: '3rem auto 0', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#475569', fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        © 2024 Devlofox Technologies. All rights reserved.
      </div>
    </footer>
  )
}
