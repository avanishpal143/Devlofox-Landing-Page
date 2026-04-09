import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'

const services = [
  { icon: 'terminal', color: 'var(--primary)', hoverBorder: 'rgba(163,166,255,0.4)', title: 'Web Development', items: ['Next.js & React Architectures', 'Custom E-commerce Engines', 'API & Microservices', 'Headless CMS Integration'], price: 'Starting at $12k' },
  { icon: 'rocket_launch', color: 'var(--secondary)', hoverBorder: 'rgba(83,221,252,0.4)', title: 'Growth Marketing', items: ['Performance Advertising', 'SEO & Content Strategy', 'Funnel Optimization', 'Retention Marketing'], price: 'Starting at $5k/mo' },
  { icon: 'auto_awesome_motion', color: 'var(--tertiary)', hoverBorder: 'rgba(193,128,255,0.4)', title: 'Brand Systems', items: ['Identity Design', 'Design System Ops', 'UI/UX Strategy', 'Motion & Interactivity'], price: 'Starting at $8k' },
  { icon: 'monitoring', color: 'var(--primary-dim)', hoverBorder: 'rgba(96,99,238,0.4)', title: 'Data Intelligence', items: ['Predictive Analytics', 'Customer Insights', 'Marketing Attribution', 'Dashboard Engineering'], price: 'Custom Quotes' },
]

const pricing = [
  { tier: 'Prototype', price: '$12,000', unit: '/project', features: ['High-fidelity UI Design', 'MVP Development (4 Weeks)', 'Technical Architecture'], featured: false },
  { tier: 'Scale Engine', price: '$35,000', unit: '/project', features: ['Full Web Ecosystem', 'Custom Data Tracking', 'SEO Infrastructure', '3 Months Post-Launch Support'], featured: true },
  { tier: 'Enterprise', price: 'Custom', unit: '/retainer', features: ['Dedicated Scrum Team', 'Platform Migration', 'Compliance & Security Ops'], featured: false },
]

export default function Services() {
  const navigate = useNavigate()
  const { msg, visible, showToast } = useToast()
  useReveal([])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const handleConsult = (e) => {
    e.preventDefault()
    showToast('Consultation booked! We\'ll reach out within 24 hours.')
  }

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
      <Toast msg={msg} visible={visible} />

      {/* Hero */}
      <section style={{ position: 'relative', paddingTop: '10rem', paddingBottom: '8rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '120%', height: 600, background: 'radial-gradient(circle at center, rgba(99,102,241,0.1) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0.375rem 1rem', borderRadius: 999, background: 'rgba(25,37,64,0.4)', border: '1px solid rgba(64,72,93,0.2)', backdropFilter: 'blur(12px)', marginBottom: '2rem' }}>
            <span className="dot-pulse" />
            <span style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--on-surface-variant)' }}>Our Expertise</span>
          </div>
          <h1 className="font-headline reveal" style={{ fontSize: 'clamp(3rem,7vw,5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.95, marginBottom: '2rem', maxWidth: 900, margin: '0 auto 2rem' }}>
            Engineering <span className="grad-hero">Future-Proof</span> Digital Ecosystems.
          </h1>
          <p className="reveal" style={{ fontSize: '1.25rem', color: 'var(--on-surface-variant)', maxWidth: 640, margin: '0 auto 3rem', lineHeight: 1.7 }}>We combine high-end design with deep technical expertise to build scalable software that accelerates business growth.</p>
          <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <button style={{ background: 'var(--primary-fixed)', color: '#000', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, padding: '1rem 2rem', borderRadius: 8, border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px rgba(163,166,255,0.2)', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              Explore Capabilities
            </button>
            <button onClick={() => navigate('/work')} style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', border: '1px solid rgba(64,72,93,0.3)', color: 'var(--on-surface)', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, padding: '1rem 2rem', borderRadius: 8, cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(25,37,64,0.5)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section style={{ padding: '6rem 1.5rem', background: 'var(--surface-container-low)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gap: '3rem', alignItems: 'start' }}>
            <div style={{ gridColumn: 'span 5' }} className="reveal">
              <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>Core Service Domains</h2>
              <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', marginBottom: '3rem', lineHeight: 1.7 }}>Our cross-functional teams specialize in the convergence of design, data, and development. We don't just build features; we architect competitive advantages.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ padding: '1.5rem', borderRadius: '0.5rem', background: 'rgba(25,37,64,0.5)', borderLeft: '4px solid var(--primary)' }}>
                  <h4 className="font-headline" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: 4 }}>Architecture First</h4>
                  <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.875rem' }}>Scalable infrastructure built for 99.9% uptime and high-velocity traffic.</p>
                </div>
                <div style={{ padding: '1.5rem', borderRadius: '0.5rem', background: 'rgba(25,37,64,0.2)', borderLeft: '4px solid rgba(64,72,93,0.2)' }}>
                  <h4 className="font-headline" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: 4 }}>Growth Driven</h4>
                  <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.875rem' }}>Marketing systems that convert attention into measurable revenue streams.</p>
                </div>
              </div>
            </div>
            <div style={{ gridColumn: 'span 7', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
              {services.map((s, i) => (
                <div key={i} className="card-hover reveal" style={{ padding: '2rem', borderRadius: '0.5rem', background: 'var(--surface-container-highest)', border: `1px solid rgba(64,72,93,0.1)`, transition: 'border-color 0.5s', cursor: 'default' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = s.hoverBorder}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(64,72,93,0.1)'}>
                  <span className="material-symbols-outlined" style={{ fontSize: 36, color: s.color, display: 'block', marginBottom: '1.5rem' }}>{s.icon}</span>
                  <h3 className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{s.title}</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                    {s.items.map(item => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>
                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: s.color, flexShrink: 0 }} />{item}
                      </li>
                    ))}
                  </ul>
                  <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(64,72,93,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', color: 'var(--on-surface-variant)', letterSpacing: '0.1em' }}>{s.price}</span>
                    <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)', fontSize: 20, transition: 'color 0.3s' }}>arrow_forward</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '6rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: '1rem' }}>Project Packages</h2>
            <p style={{ color: 'var(--on-surface-variant)', maxWidth: 480, margin: '0 auto' }}>Transparent engagement models designed for startups and enterprises alike.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '2rem', alignItems: 'center' }}>
            {pricing.map((p, i) => (
              <div key={i} className={`card-hover reveal${p.featured ? ' pricing-featured' : ''}`} style={{ padding: '2.5rem', borderRadius: '0.5rem', background: p.featured ? 'var(--surface-container-highest)' : 'var(--surface-container)', border: p.featured ? '2px solid rgba(163,166,255,0.4)' : '1px solid rgba(64,72,93,0.2)', display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: p.featured ? '0 25px 50px -12px rgba(163,166,255,0.1)' : 'none' }}>
                {p.featured && (
                  <div style={{ position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: '#000', fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', fontWeight: 900, padding: '0.25rem 1rem', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Most Popular</div>
                )}
                <span style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: p.featured ? 'var(--primary)' : 'var(--on-surface-variant)', marginBottom: '1rem' }}>{p.tier}</span>
                <div style={{ fontSize: '2.5rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, marginBottom: '1.5rem' }}>{p.price}<span style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>{p.unit}</span></div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem', flex: 1 }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.875rem' }}>
                      <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 18, fontVariationSettings: p.featured ? "'FILL' 1" : "'FILL' 0", flexShrink: 0 }}>check_circle</span>{f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/contact')} style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', background: p.featured ? 'linear-gradient(135deg,var(--primary),var(--secondary))' : 'var(--surface-container-highest)', border: p.featured ? 'none' : '1px solid rgba(64,72,93,0.3)', color: p.featured ? '#000' : 'var(--on-surface)', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s', boxShadow: p.featured ? '0 10px 30px rgba(163,166,255,0.2)' : 'none' }}>
                  {p.tier === 'Enterprise' ? 'Talk to Sales' : p.featured ? 'Get Started' : 'Select Tier'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with mini form */}
      <section style={{ padding: '8rem 1.5rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="reveal" style={{ position: 'relative', background: 'var(--surface-container-highest)', borderRadius: '0.75rem', padding: 'clamp(3rem,6vw,6rem)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(6,182,212,0.1))', opacity: 0.5 }} />
            <div className="blob" style={{ width: 320, height: 320, background: 'rgba(163,166,255,0.2)', right: -80, bottom: -80 }} />
            <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '3rem', alignItems: 'center' }}>
              <div>
                <h2 className="font-headline" style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>Ready to build the <span style={{ color: 'var(--secondary)' }}>next big thing?</span></h2>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', marginBottom: '2rem', lineHeight: 1.7 }}>Join 50+ hyper-growth companies who trust Devlofox to engineer their digital presence.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div><div className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700 }}>98%</div><div style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Client Retention</div></div>
                  <div style={{ width: 1, height: 40, background: 'rgba(64,72,93,0.3)' }} />
                  <div><div className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700 }}>250+</div><div style={{ fontSize: '0.75rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Deployments</div></div>
                </div>
              </div>
              <div style={{ background: 'rgba(6,14,32,0.5)', backdropFilter: 'blur(20px)', padding: '2rem', borderRadius: '0.5rem', border: '1px solid rgba(64,72,93,0.2)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                <h4 className="font-headline" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Book a 30-min Strategy Call</h4>
                <form onSubmit={handleConsult} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', marginBottom: 4 }}>Full Name</label>
                    <input className="form-input" placeholder="John Doe" type="text" required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', marginBottom: 4 }}>Work Email</label>
                    <input className="form-input" placeholder="john@company.com" type="email" required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.625rem', fontFamily: 'Manrope, sans-serif', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', marginBottom: 4 }}>Primary Goal</label>
                    <select className="form-input">
                      <option>Web Development</option>
                      <option>Growth Marketing</option>
                      <option>Brand Identity</option>
                      <option>Data Intelligence</option>
                    </select>
                  </div>
                  <button type="submit" style={{ width: '100%', padding: '1rem', background: 'var(--primary)', color: '#000', fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, borderRadius: 4, border: 'none', cursor: 'pointer', marginTop: '0.5rem', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-dim)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--primary)'}>
                    Confirm Consultation
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
