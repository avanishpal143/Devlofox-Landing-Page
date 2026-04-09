import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const steps = [
  { num: '01', icon: 'search', color: 'var(--primary)', bg: 'rgba(163,166,255,0.2)', title: 'Discovery', desc: 'We begin by immersing ourselves in your ecosystem. This isn\'t just a meeting; it\'s a deep dive into user psychology, technical debt, and business goals. We surface the "Unknown Unknowns."', checks: ['Stakeholder Interviews', 'Tech Stack Audit', 'Market Gap Analysis', 'User Persona Mapping'] },
  { num: '02', icon: 'architecture', color: 'var(--tertiary)', bg: 'rgba(193,128,255,0.2)', title: 'Architecture', desc: 'Before a single line of production code is written, we build the scaffolding. Our architects design systems that are resilient, modular, and ready for extreme scale.', code: true },
  { num: '03', icon: 'sprint', color: 'var(--secondary)', bg: 'rgba(83,221,252,0.2)', title: 'Rapid Sprints', desc: 'Bi-weekly iterations where you see your growth machine come to life in real-time. Every sprint delivers tangible, testable progress.', checks: ['2-Week Sprint Cycles', 'Live Demo Reviews', 'Continuous Integration', 'Real-time Feedback Loop'] },
  { num: '04', icon: 'trending_up', color: '#fff', bg: 'rgba(255,255,255,0.1)', title: 'Scale & Optimize', desc: 'Post-launch monitoring and continuous improvement to keep you ahead of the curve. We don\'t just ship and forget.', checks: ['Performance Monitoring', 'A/B Testing', 'Growth Analytics', 'Ongoing Optimization'] },
]

const timeline = [
  { label: 'Kickoff', sub: 'Week 01-02', note: 'Alignment & Setup', color: 'var(--primary)', shadow: 'rgba(163,166,255,0.8)', top: true },
  { label: 'Alpha Build', sub: 'Week 04-06', note: 'Functional Prototypes', color: 'var(--tertiary)', shadow: 'rgba(193,128,255,0.8)', top: false },
  { label: 'Load Testing', sub: 'Week 08-10', note: 'Security & Stress', color: 'var(--secondary)', shadow: 'rgba(83,221,252,0.8)', top: true },
  { label: 'Deployment', sub: 'Week 12+', note: 'V1 Live to Users', color: '#fff', shadow: 'rgba(255,255,255,0.8)', top: false, highlight: true },
]

const techStack = [
  { icon: 'code', label: 'React/Next.js', hoverColor: 'var(--primary)' },
  { icon: 'style', label: 'Tailwind CSS', hoverColor: 'var(--secondary)' },
  { icon: 'terminal', label: 'Rust / Go', hoverColor: 'var(--primary)' },
  { icon: 'cloud', label: 'AWS / Vercel', hoverColor: 'var(--secondary)' },
  { icon: 'database', label: 'PostgreSQL', hoverColor: 'var(--tertiary)' },
  { icon: 'psychology', label: 'OpenAI / ML', hoverColor: '#ff6e84' },
]

export default function Process() {
  const navigate = useNavigate()
  useReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
      {/* Hero */}
      <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '5rem', overflow: 'hidden' }}>
        <div className="blob" style={{ width: 1000, height: 600, background: 'rgba(163,166,255,0.1)', top: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 0 }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem', position: 'relative', zIndex: 1 }}>
          <div style={{ flex: '1 1 400px' }} className="reveal">
            <span style={{ display: 'inline-block', fontFamily: 'Manrope, sans-serif', color: 'var(--secondary)', letterSpacing: '0.2em', fontSize: '0.75rem', fontWeight: 700, marginBottom: '1.5rem', background: 'rgba(83,221,252,0.1)', padding: '0.25rem 1rem', borderRadius: 999 }}>METHODOLOGY</span>
            <h1 className="font-headline" style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '2rem', lineHeight: 1.1 }}>
              The Blueprint of<br /><span className="grad-hero">Digital Excellence</span>
            </h1>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', maxWidth: 480, marginBottom: '2.5rem', lineHeight: 1.7 }}>We don't just write code; we architect experiences. Our process is a fusion of algorithmic precision and creative intuition.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button style={{ background: 'var(--primary)', color: '#000', padding: '1rem 2rem', borderRadius: '0.75rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'box-shadow 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(163,166,255,0.4)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                Explore Steps <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_downward</span>
              </button>
              <button onClick={() => navigate('/work')} style={{ background: 'rgba(25,37,64,0.4)', backdropFilter: 'blur(20px)', border: '1px solid rgba(163,170,196,0.1)', padding: '1rem 2rem', borderRadius: '0.75rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: 'var(--on-surface)', cursor: 'pointer', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(25,37,64,0.7)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(25,37,64,0.4)'}>
                View Case Studies
              </button>
            </div>
          </div>
          <div style={{ flex: '1 1 400px', position: 'relative' }} className="reveal">
            <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: '0.75rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(163,166,255,0.2)', background: 'var(--surface-container-highest)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="blob" style={{ width: 256, height: 256, background: 'rgba(163,166,255,0.2)', top: 0, left: 0 }} />
              <div className="blob" style={{ width: 192, height: 192, background: 'rgba(83,221,252,0.1)', bottom: 0, right: 0 }} />
              <span className="material-symbols-outlined animate-spin-slow" style={{ fontSize: 120, color: 'rgba(163,166,255,0.3)', position: 'relative', zIndex: 1 }}>settings</span>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--surface) 0%, transparent 50%)' }} />
              <div style={{ position: 'absolute', bottom: 32, left: 32, right: 32, background: 'rgba(25,37,64,0.4)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: 8 }}>
                  <span className="dot-pulse" />
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase' }}>System Status: Optimized</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>Efficiency rating 99.8% across architectural deployments.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section style={{ padding: '6rem 1.5rem', background: 'var(--surface-container-low)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
          {/* Sticky sidebar */}
          <div style={{ flex: '0 0 280px', position: 'sticky', top: '8rem' }} className="reveal">
            <h2 className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Our Four Pillars</h2>
            <p style={{ color: 'var(--on-surface-variant)', marginBottom: '3rem' }}>A structured journey from ambiguity to scalable impact.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {steps.map((s, i) => (
                <div key={i} style={{ position: 'relative', paddingLeft: '1.5rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', opacity: i === 0 ? 1 : 0.4 }}>
                  {i === 0 && <div className="sidebar-indicator" />}
                  <span className="font-headline" style={{ fontSize: '1.25rem', fontWeight: 700, display: 'block', color: 'var(--on-surface)' }}>{s.num} {s.title}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)', fontFamily: 'Manrope, sans-serif' }}>{['Deep Context Mining', 'Structural Engineering', 'Rapid Iteration', 'Continuous Evolution'][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps content */}
          <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {steps.map((s, i) => (
              <div key={i} className="reveal" style={{ background: 'rgba(25,37,64,0.4)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.05)', padding: '3rem', borderRadius: '0.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, right: 0, padding: '2rem', fontSize: '6rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 900, color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>{s.num}</div>
                <div style={{ width: 64, height: 64, background: s.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                  <span className="material-symbols-outlined" style={{ color: s.color, fontSize: 28 }}>{s.icon}</span>
                </div>
                <h3 className="font-headline" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', lineHeight: 1.7, marginBottom: '2rem' }}>{s.desc}</p>
                {s.code ? (
                  <div style={{ background: 'var(--surface-container-lowest)', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid rgba(64,72,93,0.3)', fontFamily: 'monospace', fontSize: '0.75rem', color: 'rgba(83,221,252,0.7)' }}>
                    <div style={{ marginBottom: 8 }}><span style={{ color: 'var(--tertiary)' }}>define</span> <span style={{ color: 'var(--on-surface)' }}>SystemScalingStrategy</span> {'{'}</div>
                    <div style={{ paddingLeft: '1rem' }}>nodes: <span style={{ color: 'var(--primary-dim)' }}>"auto-elastic"</span>,</div>
                    <div style={{ paddingLeft: '1rem' }}>redundancy: <span style={{ color: 'var(--primary-dim)' }}>3x</span>,</div>
                    <div style={{ paddingLeft: '1rem' }}>latency_target: <span style={{ color: 'var(--primary-dim)' }}>&lt;50ms</span></div>
                    <div>{'}'}</div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem' }}>
                    {s.checks.map(c => (
                      <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', fontFamily: 'Manrope, sans-serif', color: 'var(--on-surface)' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--secondary)', fontSize: 16 }}>check_circle</span>{c}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '6rem 1.5rem', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', color: 'var(--tertiary)', letterSpacing: '0.1em', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>THE FLOW</span>
            <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700 }}>Operational Timeline</h2>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(64,72,93,0.5),transparent)', display: 'none' }} className="timeline-line-desktop" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '2rem' }}>
              {timeline.map((t, i) => (
                <div key={i} className="reveal" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ order: t.top ? 0 : 2, background: t.highlight ? `linear-gradient(135deg,rgba(163,166,255,0.2),rgba(83,221,252,0.2))` : 'var(--surface-container-highest)', padding: '2rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.05)', transition: 'border-color 0.3s', cursor: 'default' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = `${t.color}80`}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'}>
                    <span className="font-headline" style={{ fontWeight: 700, color: t.color, display: 'block', marginBottom: 8 }}>{t.label}</span>
                    <p style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '-0.02em', color: 'var(--on-surface-variant)' }}>{t.sub}</p>
                  </div>
                  <div style={{ order: 1, display: 'flex', justifyContent: 'center' }}>
                    <div style={{ width: t.highlight ? 24 : 16, height: t.highlight ? 24 : 16, borderRadius: '50%', background: t.color, border: '4px solid var(--surface)', boxShadow: `0 0 15px ${t.shadow}` }} />
                  </div>
                  <div style={{ order: t.top ? 2 : 0, textAlign: 'center' }}>
                    <p style={{ fontSize: '0.875rem', color: t.top ? 'var(--on-surface-variant)' : 'var(--on-surface)', fontStyle: t.top ? 'italic' : 'normal', fontWeight: t.top ? 400 : 700 }}>{t.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '6rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1 }} className="dot-grid-bg" />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', marginBottom: '4rem' }} className="reveal">
            <div style={{ maxWidth: 640 }}>
              <span style={{ fontFamily: 'Manrope, sans-serif', color: 'var(--primary)', letterSpacing: '0.3em', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>THE ENGINE ROOM</span>
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, lineHeight: 1.2 }}>We build with the tools of <em style={{ color: 'var(--secondary)', fontStyle: 'italic' }}>tomorrow</em>.</h2>
            </div>
            <p style={{ color: 'var(--on-surface-variant)', maxWidth: 320 }}>Choosing the right stack isn't about trends; it's about performance, security, and long-term maintainability.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '1.5rem' }}>
            {techStack.map((t, i) => (
              <div key={i} className="card-hover reveal" style={{ background: 'rgba(25,37,64,0.4)', backdropFilter: 'blur(20px)', border: '1px solid rgba(163,170,196,0.1)', padding: '2rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', cursor: 'default', transition: 'background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31,43,73,0.2)'; e.currentTarget.querySelector('.tech-icon').style.color = t.hoverColor }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(25,37,64,0.4)'; e.currentTarget.querySelector('.tech-icon').style.color = 'var(--on-surface-variant)' }}>
                <span className="material-symbols-outlined tech-icon" style={{ fontSize: 36, color: 'var(--on-surface-variant)', transition: 'color 0.3s' }}>{t.icon}</span>
                <span className="font-headline" style={{ fontWeight: 700, fontSize: '0.875rem', letterSpacing: '-0.02em', textAlign: 'center' }}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bento */}
      <section style={{ padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: '1.5rem', minHeight: 400 }} className="reveal">
            <div style={{ gridColumn: 'span 8', background: 'linear-gradient(135deg,var(--surface-container-highest),var(--surface))', padding: '3rem', borderRadius: '0.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
              <div className="blob" style={{ width: 320, height: 320, background: 'rgba(163,166,255,0.2)', right: -80, bottom: -80 }} />
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 800, marginBottom: '2rem', position: 'relative', zIndex: 1 }}>Ready to initiate<br />the <span style={{ color: 'var(--secondary)' }}>Blueprint?</span></h2>
              <div style={{ display: 'flex', gap: '1rem', position: 'relative', zIndex: 1 }}>
                <button onClick={() => navigate('/contact')} style={{ background: 'var(--primary)', color: '#000', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, padding: '1.25rem 2.5rem', borderRadius: 999, border: 'none', cursor: 'pointer', transition: 'box-shadow 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 25px 50px rgba(163,166,255,0.4)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                  Get Started
                </button>
              </div>
            </div>
            <div style={{ gridColumn: 'span 4', display: 'grid', gridTemplateRows: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ background: 'var(--surface-container-high)', padding: '2rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Success Rate</span>
                <div className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--secondary)' }}>99.8%</div>
              </div>
              <div style={{ background: 'var(--surface-container-high)', padding: '2rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Average Velocity</span>
                <div className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--tertiary)' }}>3.4x <span style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', fontWeight: 400 }}>faster</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
