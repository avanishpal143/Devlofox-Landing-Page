import { useLocation, useNavigate } from 'react-router-dom'

const items = [
  { path: '/', icon: 'home', label: 'Home' },
  { path: '/work', icon: 'grid_view', label: 'Work' },
  { path: '/services', icon: 'bolt', label: 'Services' },
  { path: '/process', icon: 'hub', label: 'Process' },
  { path: '/contact', icon: 'chat_bubble', label: 'Connect' },
]

export default function Dock() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div style={{
      position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)',
      zIndex: 100, display: 'flex',
    }} className="dock-wrapper">
      <div style={{
        background: 'rgba(25,37,64,0.6)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '1rem 2rem', borderRadius: 999,
        display: 'flex', alignItems: 'center', gap: '2.5rem',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }}>
        {items.map(item => {
          const active = location.pathname === item.path
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                color: active ? '#a3a6ff' : '#a3aac4',
                transition: 'color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.color = '#a3a6ff' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.color = active ? '#a3a6ff' : '#a3aac4' }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 22, fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>
                {item.icon}
              </span>
              <span style={{ fontSize: 9, fontFamily: 'Manrope, sans-serif', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
      <style>{`
        @media (max-width: 768px) { .dock-wrapper { display: none; } }
      `}</style>
    </div>
  )
}
