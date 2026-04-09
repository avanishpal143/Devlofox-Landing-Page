import { useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'

const projectTypes = [
  { type: 'web', icon: 'language', color: 'var(--primary)', label: 'Web Experience' },
  { type: 'seo', icon: 'auto_graph', color: 'var(--secondary)', label: 'SEO & Growth' },
  { type: 'brand', icon: 'style', color: 'var(--tertiary)', label: 'Branding' },
]

const budgets = ['$5k - $15k', '$15k - $30k', '$30k - $100k', '$100k+']

const faqs = [
  { q: 'How long does a typical project take?', a: 'Our sprint-based engagements typically range from 8 to 16 weeks depending on complexity. We prioritize delivering a high-fidelity MVP in the first 4 weeks.' },
  { q: 'What is your post-launch support?', a: 'Every project includes 3 months of hyper-care. We also offer retainer-based support for continuous iteration and growth.' },
  { q: 'Do you work with startups?', a: 'Yes. We have a dedicated \'Ignition Path\' for early-stage startups focused on building scalable architecture and investment-ready design systems.' },
  { q: 'What makes Devlofox different?', a: 'We combine boutique design sensibility with enterprise-grade engineering. Every project gets a dedicated team, not a template.' },
]

export default function Contact() {
  const { msg, visible, showToast } = useToast()
  const [selectedType, setSelectedType] = useState(null)
  const [selectedBudget, setSelectedBudget] = useState('$30k - $100k')
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  useReveal([])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Message sent! We\'ll get back to you within 24 hours.')
    setForm({ name: '', email: '', message: '' })
    setSelectedType(null)
  }

  return (
    <div className="page-enter" style={{ position: 'relative', zIndex: 1, paddingTop: '8rem', paddingBottom: '6rem' }}>
      <Toast msg={msg} visible={visible} />

      {/* Hero */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem 5rem', position: 'relative' }}>
        <div className="blob" style={{ width: 384, height: 384, background: 'rgba(163,166,255,0.1)', top: -160, right: -80 }} />
        <div className="blob" style={{ width: 288, height: 288, background: 'rgba(83,221,252,0.1)', top: 80, left: -80 }} />
        <div style={{ maxWidth: 750 }} className="reveal">
          <span style={{ display: 'inline-block', fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--secondary)', marginBottom: '1rem' }}>Inquiry — 2024</span>
          <h1 className="font-headline" style={{ fontSize: 'clamp(3rem,7vw,5rem)', fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '2rem' }}>
            Let's Build the<br /><span className="grad-hero">Future Together.</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--on-surface-variant)', maxWidth: 480, lineHeight: 1.7 }}>Transforming bold ideas into luminous digital realities. Tell us about your project and let's craft something extraordinary.</p>
        </div>
      </section>

      {/* Main Grid */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '3rem' }}>
        {/* Form */}
        <div className="reveal" style={{ gridColumn: 'span 1' }}>
          <div className="glass-panel" style={{ padding: 'clamp(2rem,4vw,3rem)', borderRadius: '0.5rem', position: 'relative', overflow: 'hidden' }}>
            {/* Step indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ width: 48, height: 4, background: 'var(--primary)', borderRadius: 999 }} />
                <div style={{ width: 48, height: 4, background: 'var(--surface-container-highest)', borderRadius: 999 }} />
                <div style={{ width: 48, height: 4, background: 'var(--surface-container-highest)', borderRadius: 999 }} />
              </div>
              <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', fontWeight: 700, color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Step 01 / 03</span>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {/* Name + Email */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Your Full Name</label>
                  <input className="form-input" placeholder="John Doe" type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email Address</label>
                  <input className="form-input" placeholder="john@company.com" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                </div>
              </div>

              {/* Project Type */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Project Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }}>
                  {projectTypes.map(pt => (
                    <button key={pt.type} type="button" onClick={() => setSelectedType(pt.type)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem', background: selectedType === pt.type ? 'rgba(96,99,238,0.2)' : 'var(--surface-container)', border: `1px solid ${selectedType === pt.type ? 'rgba(96,99,238,0.5)' : 'rgba(64,72,93,0.1)'}`, borderRadius: '0.5rem', cursor: 'pointer', transition: 'all 0.3s', gap: '0.75rem' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 28, color: pt.color }}>{pt.icon}</span>
                      <span className="font-headline" style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--on-surface)' }}>{pt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Budget Range (USD)</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {budgets.map(b => (
                    <button key={b} type="button" onClick={() => setSelectedBudget(b)} style={{ padding: '0.75rem 1.5rem', borderRadius: 999, background: selectedBudget === b ? 'var(--primary)' : 'var(--surface-container-highest)', color: selectedBudget === b ? '#000' : 'var(--on-surface-variant)', fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.3s', fontSize: '0.875rem' }}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Project Vision</label>
                <textarea className="form-input" placeholder="Tell us about your goals, timelines, and the impact you want to make..." rows={5} style={{ resize: 'none', borderRadius: '0.5rem' }} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              </div>

              <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg,var(--primary-fixed),var(--secondary-fixed))', color: '#000', fontWeight: 700, padding: '1.25rem 2rem', borderRadius: 999, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1.125rem', boxShadow: '0 20px 40px rgba(163,166,255,0.3)', transition: 'transform 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                Send Inquiry <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_forward</span>
              </button>
            </form>
          </div>
        </div>

        {/* Info + FAQ */}
        <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {/* Contact details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 className="font-headline" style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--on-surface)' }}>Connect Directly</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { icon: 'alternate_email', color: 'var(--primary)', hoverBg: 'var(--primary)', hoverColor: '#000', label: 'Email Us', value: 'hello@devlofox.com' },
                { icon: 'location_on', color: 'var(--secondary)', hoverBg: 'var(--secondary)', hoverColor: '#004b58', label: 'HQ Office', value: '72 Tech Avenue, Suite 404\nSan Francisco, CA 94103' },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}
                  onMouseEnter={e => { const icon = e.currentTarget.querySelector('.contact-icon'); icon.style.background = c.hoverBg; icon.style.color = c.hoverColor }}
                  onMouseLeave={e => { const icon = e.currentTarget.querySelector('.contact-icon'); icon.style.background = 'var(--surface-container-highest)'; icon.style.color = c.color }}>
                  <div className="contact-icon" style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--surface-container-highest)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, flexShrink: 0, transition: 'all 0.3s' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>{c.icon}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', marginBottom: 4 }}>{c.label}</p>
                    <p className="font-headline" style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--on-surface)', whiteSpace: 'pre-line' }}>{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', marginBottom: '1.5rem' }}>Follow the Journey</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {[
                  <svg key="x" className="w-5 h-5 fill-current" viewBox="0 0 24 24" style={{ width: 20, height: 20 }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                  <svg key="li" viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: 'currentColor' }}><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>,
                  <svg key="ig" viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: 'currentColor' }}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>,
                ].map((svg, i) => (
                  <a key={i} href="#" style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(25,37,64,0.4)', backdropFilter: 'blur(20px)', border: '1px solid rgba(163,170,196,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-surface)', textDecoration: 'none', transition: 'background 0.2s, color 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = '#000' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(25,37,64,0.4)'; e.currentTarget.style.color = 'var(--on-surface)' }}>
                    {svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div style={{ paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 className="font-headline" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '1.5rem' }}>Engagement Model FAQ</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {faqs.map((faq, i) => (
                <div key={i} style={{ background: 'var(--surface-container-low)', borderRadius: '0.5rem', overflow: 'hidden', transition: 'all 0.3s' }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--on-surface)', textAlign: 'left', gap: '1rem' }}>
                    <span className="font-headline" style={{ fontWeight: 600, fontSize: '0.95rem' }}>{faq.q}</span>
                    <span className="material-symbols-outlined expand-icon" style={{ fontSize: 22, flexShrink: 0, transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s', color: 'var(--on-surface-variant)' }}>expand_more</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--on-surface-variant)', lineHeight: 1.7, fontSize: '0.9rem' }}>{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
