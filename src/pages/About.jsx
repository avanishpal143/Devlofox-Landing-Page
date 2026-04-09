import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const team = [
  { name: 'Elias Thorne', role: 'Founder & Chief Architect', color: 'var(--secondary)', hoverBg: 'rgba(163,166,255,0.2)', icon: 'person', desc: 'Ex-Stripe lead engineer with a passion for geometric UI and zero-latency backend systems.' },
  { name: 'Maya Sterling', role: 'Design Director', color: 'var(--tertiary)', hoverBg: 'rgba(193,128,255,0.2)', icon: 'person', desc: 'Pioneering the \'Nebula\' aesthetic. Former creative lead for high-frequency trading platforms.' },
  { name: 'Dr. Julian Vane', role: 'Head of R&D', color: 'var(--primary-dim)', hoverBg: 'rgba(83,221,252,0.2)', icon: 'person', desc: 'PhD in Quantum Computing. Specialized in distributed consensus algorithms and data security.' },
]

const timeline = [
  { year: '2018', title: 'The First Fox', desc: 'Devlofox begins as an underground collective of engineers in London, focused on solving un-solvable fintech problems.', color: 'var(--primary)', shadow: 'rgba(163,166,255,1)', left: true },
  { year: '2021', title: 'Going Global', desc: 'Expansion to San Francisco and Tokyo. The team grows to 40 specialists and launches the first proprietary core framework.', color: 'var(--secondary)', shadow: 'rgba(83,221,252,1)', left: false },
  { year: '2024', title: 'Present Era', desc: 'Devlofox becomes the leading agency for Web3 infrastructure and premium AI-integrated SaaS products.', color: 'var(--tertiary)', shadow: 'rgba(193,128,255,1)', left: true },
]

export default function About() {
  const navigate = useNavigate()
  useReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1, paddingTop: '8rem', overflow: 'hidden' }}>
      {/* Hero */}
      <section style={{ position: 'relative', padding: '0 1.5rem 6rem', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ position: 'absolute', width: 384, height: 384, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.15, background: 'radial-gradient(circle,#a3a6ff 0%,#53ddfc 100%)', top: -160, left: -80 }} />
        <div style={{ position: 'absolute', width: 320, height: 320, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.15, background: 'radial-gradient(circle,#c180ff 0%,#a3a6ff 100%)', top: 80, right: -80 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800 }} className="reveal">
          <span style={{ fontFamily: 'Manrope, sans-serif', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.75rem', display: 'block', marginBottom: '1.5rem' }}>Precision Software Engineering</span>
          <h1 className="font-headline" style={{ fontSize: 'clamp(3rem,8vw,5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '2rem' }}>
            Engineering for<br /><span className="text-gradient">the 0.1%.</span>
          </h1>
          <p style={{ fontSize: 'clamp(1.125rem,2vw,1.5rem)', color: 'var(--on-surface-variant)', maxWidth: 640, lineHeight: 1.7 }}>We don't build generic SaaS. We architect high-performance digital ecosystems for category leaders who demand technical superiority and editorial aesthetics.</p>
        </div>
      </section>

      {/* Stats Bento */}
      <section style={{ background: 'var(--surface-container-low)', padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.5rem' }}>
          <div className="glass-panel card-hover reveal" style={{ gridColumn: 'span 2', padding: '2.5rem', borderRadius: '0.5rem', height: 256, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden', position: 'relative' }}>
            <div className="blob" style={{ width: '100%', height: '100%', background: 'rgba(163,166,255,0.1)', top: 0, left: 0 }} />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)', position: 'relative', zIndex: 1 }}>Global Presence</span>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 className="font-headline" style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--on-surface)' }}>14</h3>
              <p style={{ color: 'var(--on-surface-variant)' }}>Active nodes across 3 continents.</p>
            </div>
          </div>
          <div className="glass-panel card-hover reveal" style={{ padding: '2.5rem', borderRadius: '0.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <h3 className="font-headline text-gradient" style={{ fontSize: '3rem', fontWeight: 700, marginBottom: 8 }}>99.9</h3>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Uptime SLA</p>
          </div>
          <div className="glass-panel card-hover reveal" style={{ padding: '2.5rem', borderRadius: '0.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <h3 className="font-headline" style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: 8 }}>12M+</h3>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>End Users</p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section style={{ padding: '8rem 1.5rem', maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '5rem', alignItems: 'center' }}>
        <div className="reveal" style={{ order: 2 }}>
          <div style={{ borderRadius: '0.5rem', overflow: 'hidden', height: 500, boxShadow: '0 25px 50px -12px rgba(96,99,238,0.2)', background: 'var(--surface-container-highest)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div className="blob" style={{ width: 256, height: 256, background: 'rgba(163,166,255,0.2)', top: 0, left: 0 }} />
            <div className="blob" style={{ width: 192, height: 192, background: 'rgba(83,221,252,0.1)', bottom: 0, right: 0 }} />
            <span className="material-symbols-outlined" style={{ fontSize: 128, color: 'rgba(163,166,255,0.2)', position: 'relative', zIndex: 1 }}>diamond</span>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--surface) 0%, transparent 50%)' }} />
          </div>
        </div>
        <div className="reveal" style={{ order: 1, display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div>
            <h2 className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '1.5rem' }}>The Mission</h2>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--on-surface-variant)' }}>To eliminate mediocrity in the enterprise software space. We bridge the gap between high-art design and low-latency infrastructure, creating tools that are as powerful to use as they are beautiful to behold.</p>
          </div>
          <div style={{ borderLeft: '2px solid var(--primary-dim)', paddingLeft: '2rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
            <h2 className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '1.5rem' }}>The Vision</h2>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--on-surface-variant)' }}>By 2030, Devlofox will be the standard for "Boutique Engineering"—the definitive partner for visionaries who refuse to compromise on technical integrity.</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: 'var(--surface-container-low)', padding: '8rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.75rem' }}>Architects of Change</span>
            <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: 'var(--on-surface)', marginTop: '1rem' }}>Founded by Visionaries</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem' }}>
            {team.map((m, i) => (
              <div key={i} className="reveal" style={{ cursor: 'default' }}
                onMouseEnter={e => e.currentTarget.querySelector('.team-img').style.background = m.hoverBg}
                onMouseLeave={e => e.currentTarget.querySelector('.team-img').style.background = 'var(--surface-container-highest)'}>
                <div className="team-img" style={{ aspectRatio: '4/5', borderRadius: '0.5rem', overflow: 'hidden', marginBottom: '1.5rem', background: 'var(--surface-container-highest)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transition: 'background 0.7s' }}>
                  <div className="blob" style={{ width: '100%', height: '100%', background: `${m.color}20`, top: 0, left: 0 }} />
                  <span className="material-symbols-outlined" style={{ fontSize: 96, color: `${m.color}50`, position: 'relative', zIndex: 1 }}>{m.icon}</span>
                </div>
                <h4 className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--on-surface)' }}>{m.name}</h4>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: m.color, marginTop: 4, marginBottom: '1rem' }}>{m.role}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section style={{ padding: '8rem 1.5rem', maxWidth: 800, margin: '0 auto', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(64,72,93,0.3)', transform: 'translateX(-50%)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          {timeline.map((t, i) => (
            <div key={i} className="reveal" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'none', position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 16, height: 16, borderRadius: '50%', background: t.color, boxShadow: `0 0 20px ${t.shadow}`, zIndex: 10 }} className="timeline-dot" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '2rem', alignItems: 'center', width: '100%' }}>
                <div style={{ textAlign: 'right', order: t.left ? 0 : 2 }}>
                  {t.left && (
                    <>
                      <h3 className="font-headline" style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '1rem' }}>{t.title}</h3>
                      <p style={{ color: 'var(--on-surface-variant)' }}>{t.desc}</p>
                    </>
                  )}
                  {!t.left && (
                    <span className="font-headline" style={{ fontSize: '4rem', fontWeight: 900, color: 'rgba(255,255,255,0.07)' }}>{t.year}</span>
                  )}
                </div>
                <div style={{ width: 16, height: 16, borderRadius: '50%', background: t.color, boxShadow: `0 0 20px ${t.shadow}`, flexShrink: 0 }} />
                <div style={{ order: t.left ? 2 : 0 }}>
                  {!t.left && (
                    <>
                      <h3 className="font-headline" style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '1rem' }}>{t.title}</h3>
                      <p style={{ color: 'var(--on-surface-variant)' }}>{t.desc}</p>
                    </>
                  )}
                  {t.left && (
                    <span className="font-headline" style={{ fontSize: '4rem', fontWeight: 900, color: 'rgba(255,255,255,0.07)' }}>{t.year}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '10rem 1.5rem' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="glass-panel reveal" style={{ borderRadius: '0.75rem', padding: 'clamp(3rem,6vw,4rem)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="blob" style={{ width: 256, height: 256, background: 'rgba(163,166,255,0.2)', top: -96, right: -96 }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '2rem' }}>Ready to evolve?</h2>
              <button onClick={() => navigate('/contact')} style={{ background: 'var(--primary)', color: '#000', padding: '1.25rem 2.5rem', borderRadius: 999, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1.125rem', border: 'none', cursor: 'pointer', transition: 'box-shadow 0.3s, transform 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(163,166,255,0.4)'; e.currentTarget.style.transform = 'scale(1.05)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)' }}>
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
