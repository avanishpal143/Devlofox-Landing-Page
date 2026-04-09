import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

const services = [
  { icon: 'developer_mode', color: 'var(--primary)', bg: 'rgba(163,166,255,0.1)', title: 'Web Ecosystems', desc: 'Scalable, high-performance web applications built with modern architectural patterns.', tags: ['REACT & NEXT.JS', 'FULL-STACK DEPLOYMENT'] },
  { icon: 'rocket_launch', color: 'var(--secondary)', bg: 'rgba(83,221,252,0.1)', title: 'Growth Marketing', desc: 'SEO and conversion optimization that turns traffic into tangible revenue streams.', tags: ['SEO STRATEGY', 'CONVERSION FUNNELS'] },
  { icon: 'token', color: 'var(--tertiary)', bg: 'rgba(193,128,255,0.1)', title: 'Brand Systems', desc: 'Identity systems that resonate across every digital touchpoint and physical medium.', tags: ['VISUAL IDENTITY', 'MOTION DESIGN'] },
  { icon: 'query_stats', color: '#fff', bg: 'rgba(255,255,255,0.1)', title: 'Data Intelligence', desc: 'Predictive analytics and dashboarding to guide your next big business move.', tags: ['USER ANALYTICS', 'AI INTEGRATION'] },
]

const stats = [
  { value: '150+', label: 'Global Partners', cls: 'grad-primary' },
  { value: '$42M+', label: 'Revenue Generated', cls: 'grad-secondary' },
  { value: '12', label: 'Industry Awards', cls: 'grad-tertiary' },
  { value: '9ms', label: 'Avg. Server Response', cls: 'grad-primary' },
]

const testimonials = [
  { quote: '"Devlofox didn\'t just rebuild our platform; they re-engineered our entire digital business model. Our conversion rates tripled within 60 days."', name: 'Marcus Thorne', role: 'CEO, NEXUS LOGISTICS', initials: 'MT', grad: 'linear-gradient(135deg,#a3a6ff,#53ddfc)' },
  { quote: '"The level of technical precision and visual polish they brought to our rebranding was world-class. Truly the best in the SaaS space."', name: 'Elena Vance', role: 'HEAD OF PRODUCT, VELOCITY AI', initials: 'EV', grad: 'linear-gradient(135deg,#c180ff,#a3a6ff)' },
]

const tickerItems = ['Web Development', 'SEO Strategy', 'Brand Systems', 'Data Intelligence', 'UI/UX Design', 'Performance Optimization', 'AI Integration', 'Growth Marketing']

export default function Home() {
  const navigate = useNavigate()
  useReveal([])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 1.5rem 2rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(163,166,255,0.15) 0%, rgba(6,14,32,0) 70%)' }} />
        <div className="blob animate-float" style={{ width: 384, height: 384, background: 'rgba(99,102,241,0.2)', top: '25%', left: -80 }} />
        <div className="blob animate-float2" style={{ width: 320, height: 320, background: 'rgba(193,128,255,0.2)', bottom: '25%', right: -80 }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.05 }} className="dot-grid-bg" />

        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <div className="reveal">
            <span style={{ display: 'inline-block', padding: '0.25rem 1rem', borderRadius: 999, border: '1px solid rgba(163,166,255,0.3)', background: 'rgba(163,166,255,0.05)', color: 'var(--primary)', fontFamily: 'Manrope, sans-serif', fontSize: '0.625rem', letterSpacing: '0.2em', fontWeight: 700, textTransform: 'uppercase', marginBottom: '2rem' }}>
              The Next Generation of Digital
            </span>
          </div>
          <h1 className="reveal font-headline" style={{ fontSize: 'clamp(2.5rem,8vw,5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1.1, marginBottom: '2rem' }}>
            We Don't Just Build Websites.<br />
            <span className="grad-hero">We Build Growth Machines.</span>
          </h1>
          <p className="reveal" style={{ color: 'var(--on-surface-variant)', maxWidth: 640, margin: '0 auto 3rem', fontSize: 'clamp(1rem,2vw,1.25rem)', lineHeight: 1.7 }}>
            Transforming bold ideas into high-performance digital ecosystems through strategic engineering and premium aesthetics.
          </p>
          <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
            <button onClick={() => navigate('/contact')} style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg,var(--primary-fixed),var(--secondary-fixed))', color: '#000', borderRadius: 8, fontWeight: 700, fontSize: '1.125rem', border: 'none', cursor: 'pointer', transition: 'box-shadow 0.3s, transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(163,166,255,0.4)'; e.currentTarget.style.transform = 'scale(1.04)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)' }}>
              Launch Your Vision
            </button>
            <button onClick={() => navigate('/work')} style={{ padding: '1rem 2rem', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontWeight: 700, fontSize: '1.125rem', color: 'var(--on-surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
              View Portfolio <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_forward</span>
            </button>
          </div>
          <div className="reveal" style={{ marginTop: '5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem', color: 'var(--on-surface-variant)', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6 }}>
            {[['code', 'Web Dev'], ['search', 'SEO'], ['palette', 'Branding'], ['speed', 'Performance']].map(([icon, label]) => (
              <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span> {label}
              </span>
            ))}
          </div>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.4 }}>
          <span style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Scroll</span>
          <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--primary), transparent)' }} />
        </div>
      </section>

      {/* Ticker */}
      <div style={{ padding: '1.5rem 0', background: 'var(--surface-container-low)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        <div className="ticker">
          <div className="animate-marquee" style={{ display: 'flex', gap: '4rem', whiteSpace: 'nowrap' }}>
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} style={{ color: i % 2 === 0 ? 'rgba(163,170,196,0.4)' : 'var(--primary)', fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                {i % 2 === 0 ? item : '✦'}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section style={{ padding: '6rem 1.5rem', background: 'var(--surface-container-low)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem', gap: '2rem' }}>
            <div className="reveal" style={{ maxWidth: 640 }}>
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: '1.5rem' }}>Expertise That Scales</h2>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem' }}>End-to-end digital solutions designed to capture attention and convert at scale.</p>
            </div>
            <button className="reveal" onClick={() => navigate('/services')} style={{ background: 'none', border: 'none', color: 'var(--secondary)', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1rem', transition: 'gap 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.gap = '16px'}
              onMouseLeave={e => e.currentTarget.style.gap = '8px'}>
              All Services <span className="material-symbols-outlined" style={{ fontSize: 20 }}>east</span>
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {services.map((s, i) => (
              <div key={i} className="glass-panel glow-border-hover card-hover reveal" style={{ padding: '2rem', borderRadius: '1rem', transition: 'all 0.5s', cursor: 'default' }}>
                <div style={{ width: 56, height: 56, background: s.bg, borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', transition: 'transform 0.3s' }}>
                  <span className="material-symbols-outlined" style={{ color: s.color, fontSize: 28 }}>{s.icon}</span>
                </div>
                <h3 className="font-headline" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{s.desc}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {s.tags.map(tag => (
                    <li key={tag} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', fontWeight: 700, color: 'rgba(222,229,255,0.7)' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section style={{ padding: '6rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>
          <div className="reveal" style={{ flex: '1 1 400px', position: 'relative' }}>
            <div style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(163,166,255,0.2)', background: 'linear-gradient(135deg,var(--surface-container-highest),var(--surface-container))', height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div className="blob" style={{ width: 256, height: 256, background: 'rgba(163,166,255,0.3)', top: 0, left: 0 }} />
              <div className="blob" style={{ width: 192, height: 192, background: 'rgba(83,221,252,0.2)', bottom: 0, right: 0 }} />
              <span className="material-symbols-outlined" style={{ fontSize: 96, color: 'rgba(163,166,255,0.5)', position: 'relative', zIndex: 1 }}>code_blocks</span>
            </div>
            <div className="glass-panel animate-float2" style={{ position: 'absolute', bottom: -40, right: -40, padding: '2rem', borderRadius: '1rem', borderTop: '2px solid var(--primary)', maxWidth: 240 }}>
              <p className="font-headline" style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>98%</p>
              <p style={{ fontSize: '0.875rem', fontWeight: 700, fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '-0.02em' }}>Project Success Rate</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: '0.5rem' }}>Measured by revenue growth for our client cohort.</p>
            </div>
          </div>
          <div className="reveal" style={{ flex: '1 1 400px' }}>
            <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: '2rem' }}>Engineering for the 0.1%</h2>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>We don't settle for "good enough." In a world saturated with generic templates, Devlofox provides the edge needed to dominate your market category.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { icon: 'speed', color: 'var(--primary)', bg: 'rgba(163,166,255,0.05)', border: 'rgba(163,166,255,0.2)', title: 'Extreme Performance', desc: 'Lighthouse scores are not a vanity metric for us. We build for sub-second load times.' },
                { icon: 'verified_user', color: 'var(--secondary)', bg: 'rgba(83,221,252,0.05)', border: 'rgba(83,221,252,0.2)', title: 'Security-First Culture', desc: 'Enterprise-grade security protocols integrated from line one of code.' },
                { icon: 'auto_awesome', color: 'var(--tertiary)', bg: 'rgba(193,128,255,0.05)', border: 'rgba(193,128,255,0.2)', title: 'Pixel-Perfect Design', desc: 'Every pixel is intentional. We craft interfaces that users fall in love with.' },
              ].map(item => (
                <div key={item.title} style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ flexShrink: 0, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', background: item.bg, borderRadius: '50%', border: `1px solid ${item.border}` }}>
                    <span className="material-symbols-outlined" style={{ color: item.color, fontSize: 22 }}>{item.icon}</span>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h4>
                    <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '5rem 1.5rem', background: 'var(--surface-container-low)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2rem' }}>
          {stats.map(s => (
            <div key={s.label} className="reveal" style={{ textAlign: 'center' }}>
              <p className={`font-headline ${s.cls}`} style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '0.5rem' }}>{s.value}</p>
              <p style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '6rem 1.5rem', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h2 className="font-headline reveal" style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 700, marginBottom: '4rem', textAlign: 'center' }}>Trusted by Industry Disruptors</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="glass-panel card-hover reveal" style={{ padding: '2.5rem', borderRadius: '1rem' }}>
                <div style={{ display: 'flex', gap: 4, color: 'var(--secondary)', marginBottom: '1.5rem' }}>
                  {Array(5).fill(0).map((_, j) => <span key={j} className="material-symbols-outlined" style={{ fontSize: 20, fontVariationSettings: "'FILL' 1" }}>star</span>)}
                </div>
                <p style={{ fontSize: '1.125rem', lineHeight: 1.7, marginBottom: '2.5rem', fontStyle: 'italic' }}>{t.quote}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: t.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#000', fontSize: '0.875rem' }}>{t.initials}</div>
                  <div>
                    <p style={{ fontWeight: 700 }}>{t.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', fontFamily: 'Manrope, sans-serif' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="reveal" style={{ position: 'relative', overflow: 'hidden', borderRadius: '1rem', padding: 'clamp(3rem,6vw,5rem) 2rem', textAlign: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,var(--primary),var(--tertiary),var(--secondary))', opacity: 0.9 }} />
            <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,6vw,4.5rem)', fontWeight: 800, color: '#000', marginBottom: '2rem', letterSpacing: '-0.04em' }}>Ready to Scale?<br />Let's Talk Numbers.</h2>
              <p style={{ color: 'rgba(0,0,0,0.7)', maxWidth: 480, margin: '0 auto 3rem', fontSize: '1.125rem', fontWeight: 500 }}>Book a free 15-minute strategy audit where we'll identify three immediate growth opportunities for your project.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                <button onClick={() => navigate('/contact')} style={{ padding: '1.25rem 2.5rem', background: '#000', color: 'var(--primary)', borderRadius: 999, fontWeight: 900, fontSize: '1.25rem', border: 'none', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                  Book Strategy Audit
                </button>
                <button onClick={() => navigate('/contact')} style={{ padding: '1.25rem 2.5rem', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', color: '#000', borderRadius: 999, fontWeight: 700, fontSize: '1.25rem', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
