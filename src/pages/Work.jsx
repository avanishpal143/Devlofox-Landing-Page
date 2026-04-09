import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const projects = [
  { id: 1, title: 'Aura Collective', category: 'web', tags: ['ECOMMERCE', 'WEBFLOW'], desc: 'Redefining luxury retail through a headless commerce experience.', metric: '$2.4M', metricLabel: 'Revenue Growth', icon: 'shopping_bag', color: 'rgba(99,102,241,0.5)', span: 8 },
  { id: 2, title: 'Lumina Wallet', category: 'mobile', tags: ['FINTECH'], desc: 'The future of decentralized assets.', icon: 'account_balance_wallet', color: 'rgba(193,128,255,0.5)', span: 4 },
  { id: 3, title: 'Syncro SaaS', category: 'web', tags: ['SAAS'], desc: 'Productivity at the speed of light.', icon: 'task_alt', color: 'rgba(83,221,252,0.3)', span: 4 },
  { id: 4, title: 'Visionary Studios', category: 'brand', tags: ['BRANDING', 'AWWWARDS SOTD'], desc: 'Brand identity for the next generation of creators.', icon: 'palette', color: 'rgba(193,128,255,0.4)', span: 8, award: true },
  { id: 5, title: 'Nexum Analytics', category: 'ai', tags: ['AI', 'FINTECH'], desc: 'Predictive analytics platform for enterprise growth.', metric: '+340%', metricLabel: 'User Retention', icon: 'monitoring', color: 'rgba(163,166,255,0.4)', span: 6 },
  { id: 6, title: 'Orbit CMS', category: 'web', tags: ['CMS', 'HEADLESS'], desc: 'Content management reimagined for modern teams.', icon: 'hub', color: 'rgba(83,221,252,0.4)', span: 6 },
]

const filters = ['all', 'web', 'mobile', 'brand', 'ai']

const stats = [
  { value: '150+', label: 'Projects Delivered', color: 'var(--primary)' },
  { value: '12M+', label: 'Active Users Reached', color: 'var(--secondary)' },
  { value: '14', label: 'Design Awards', color: 'var(--tertiary)' },
  { value: '98%', label: 'Client Retention', color: '#fff' },
]

export default function Work() {
  const navigate = useNavigate()
  const [active, setActive] = useState('all')
  useReveal([active])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const filtered = active === 'all' ? projects : projects.filter(p => p.category === active)

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1, paddingTop: '6rem' }}>
      {/* Hero */}
      <section style={{ padding: '5rem 1.5rem', overflow: 'hidden', position: 'relative' }}>
        <div className="blob" style={{ width: 384, height: 384, background: 'rgba(96,99,238,0.2)', top: -96, left: -96 }} />
        <div className="blob" style={{ width: 384, height: 384, background: 'rgba(64,206,237,0.1)', bottom: -96, right: -96 }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <div style={{ flex: '1 1 400px' }} className="reveal">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0.25rem 1rem', borderRadius: 999, background: 'var(--surface-container-highest)', border: '1px solid rgba(64,72,93,0.2)', marginBottom: '2rem' }}>
              <span className="dot-pulse" />
              <span style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--on-surface-variant)' }}>Featured Portfolio 2024</span>
            </div>
            <h1 className="font-headline" style={{ fontSize: 'clamp(3rem,7vw,5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '2rem' }}>
              Crafting <span className="grad-hero">Digital</span> Masterpieces.
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--on-surface-variant)', maxWidth: 480, lineHeight: 1.7 }}>We push the boundaries of design and technology to deliver immersive digital experiences that scale businesses and captivate users.</p>
          </div>
          <div style={{ flex: '1 1 400px', position: 'relative' }} className="reveal">
            <div style={{ position: 'absolute', inset: -16, background: 'linear-gradient(135deg,rgba(96,99,238,0.2),rgba(64,206,237,0.2))', opacity: 0.2, filter: 'blur(32px)', borderRadius: '1rem' }} />
            <div style={{ position: 'relative', background: 'var(--surface-container-low)', borderRadius: '0.75rem', padding: 8, border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 0 80px -10px rgba(96,99,238,0.15)' }}>
              <div style={{ borderRadius: '0.5rem', height: 400, background: 'linear-gradient(135deg,var(--surface-container-highest),var(--surface-container))', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div className="blob" style={{ width: 192, height: 192, background: 'rgba(163,166,255,0.3)', top: 0, left: 0 }} />
                <span className="material-symbols-outlined" style={{ fontSize: 96, color: 'rgba(163,166,255,0.4)', position: 'relative', zIndex: 1 }}>dashboard</span>
              </div>
              <div style={{ position: 'absolute', bottom: 32, left: 32, right: 32, padding: '1.5rem', background: 'rgba(25,37,64,0.6)', backdropFilter: 'blur(20px)', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', color: 'var(--secondary)', marginBottom: 4 }}>Fintech Solution</p>
                    <h3 className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Nexum Analytics</h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p className="font-headline" style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>+340%</p>
                    <p style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', color: 'var(--on-surface-variant)' }}>User Retention</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', background: 'rgba(9,19,40,0.5)', padding: '1rem', borderRadius: 999, border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflowX: 'auto', padding: '0 0.5rem' }} className="no-scrollbar">
            {filters.map(f => (
              <button key={f} onClick={() => setActive(f)} style={{ padding: '0.5rem 1.5rem', borderRadius: 999, background: active === f ? 'var(--primary)' : 'transparent', color: active === f ? '#000' : 'var(--on-surface-variant)', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', textTransform: 'capitalize' }}>
                {f === 'all' ? 'All Work' : f === 'web' ? 'Web Platforms' : f === 'mobile' ? 'Mobile Apps' : f === 'brand' ? 'Branding' : 'AI Tools'}
              </button>
            ))}
          </div>
          <span style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', color: 'var(--on-surface-variant)', paddingRight: '1rem' }}>Showing {filtered.length} Projects</span>
        </div>
      </section>

      {/* Grid */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem 8rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
          {filtered.map(p => (
            <div key={p.id} className="bento-item reveal" style={{ gridColumn: `span ${window.innerWidth < 768 ? 12 : p.span}`, position: 'relative', overflow: 'hidden', borderRadius: '0.75rem', background: 'var(--surface-container)', cursor: 'pointer' }}>
              <div style={{ height: p.span >= 8 ? 500 : 400, background: `linear-gradient(135deg,${p.color},var(--surface-container))`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div className="blob" style={{ width: 256, height: 256, background: p.color, top: 0, left: 0 }} />
                <span className="material-symbols-outlined" style={{ fontSize: 120, color: 'rgba(255,255,255,0.15)', position: 'relative', zIndex: 1 }}>{p.icon}</span>
              </div>
              {p.award && (
                <div style={{ position: 'absolute', top: 0, right: 0, padding: '2rem', zIndex: 10 }}>
                  <div style={{ background: 'var(--secondary)', padding: '0.25rem 1rem', borderRadius: 999, color: '#004b58', fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase' }}>Winner: AWWWARDS SOTD</div>
                </div>
              )}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)', opacity: 0.9 }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, padding: p.span >= 8 ? '2.5rem' : '2rem', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {p.tags.map(tag => (
                      <span key={tag} style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', border: '1px solid rgba(163,166,255,0.3)', padding: '0.125rem 0.5rem', borderRadius: 999, color: 'var(--primary)' }}>{tag}</span>
                    ))}
                  </div>
                  <h3 className="font-headline" style={{ fontSize: p.span >= 8 ? '2.5rem' : '1.5rem', fontWeight: 800 }}>{p.title}</h3>
                  <p style={{ color: 'var(--on-surface-variant)', maxWidth: 400, fontSize: '0.9rem' }}>{p.desc}</p>
                </div>
                {p.metric && (
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span className="font-headline" style={{ fontSize: p.span >= 8 ? '3rem' : '1.5rem', fontWeight: 900, color: '#fff' }}>{p.metric}</span>
                    <p style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', color: 'var(--on-surface-variant)', letterSpacing: '0.1em' }}>{p.metricLabel}</p>
                  </div>
                )}
                {!p.metric && p.span >= 8 && (
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span className="material-symbols-outlined" style={{ color: '#fff', fontSize: 22 }}>north_east</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--surface-container-low)', padding: '6rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '3rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          {stats.map(s => (
            <div key={s.label} className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p className="font-headline" style={{ fontSize: '3rem', fontWeight: 900, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '8rem 1.5rem' }}>
        <div className="reveal" style={{ position: 'relative', background: 'var(--surface-container-highest)', borderRadius: '0.75rem', padding: 'clamp(3rem,6vw,6rem)', overflow: 'hidden', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 0 80px -10px rgba(96,99,238,0.15)' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(96,99,238,0.1),rgba(64,206,237,0.1))' }} />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <h2 className="font-headline" style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1 }}>Ready to build the <span style={{ color: 'var(--secondary)' }}>Extraordinary?</span></h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>Let's collaborate to create a digital presence that doesn't just exist, but dominates.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
              <button onClick={() => navigate('/contact')} style={{ background: 'linear-gradient(135deg,var(--primary-fixed),var(--secondary-fixed))', color: '#000', padding: '1.25rem 2.5rem', borderRadius: 999, fontWeight: 900, fontSize: '1.125rem', border: 'none', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(96,99,238,0.3)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}>
                Start Your Project
              </button>
              <button onClick={() => navigate('/contact')} style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '1.25rem 2.5rem', borderRadius: 999, fontWeight: 900, fontSize: '1.125rem', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                Book a Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
