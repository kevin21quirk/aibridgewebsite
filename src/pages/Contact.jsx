import { useState, useEffect, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { Link } from 'react-router-dom'
import { Phone, Mail, Clock, Send, X } from 'lucide-react'
import { SERVICES as CORE_SERVICES } from '../data/services'
import { EMAIL, EMAIL_HREF, HOURS, HOURS_NOTE, PHONE_HREF, PHONE_LABEL } from '../data/site'

const SERVICES = [
  ...CORE_SERVICES.map((s) => s.title),
  'AI Platform', 'AI Training', 'Post-Quantum Readiness Check', 'Not sure yet',
]

const INFO = [
  { icon: Phone, label: 'Phone', href: PHONE_HREF, value: PHONE_LABEL, conversion: 'click-phone' },
  { icon: Mail,  label: 'Email', href: EMAIL_HREF, value: EMAIL, conversion: 'click-email' },
  { icon: Clock, label: 'Hours', value: `${HOURS}\n${HOURS_NOTE}` },
]

const WHY = [
  'Free initial consultation',
  'Tailored solutions for your budget',
  'UK-based expert team',
  'Ongoing support & maintenance',
]

/* ── Particle canvas ── */
function NetCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    const N = 55
    const pts = []
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    for (let i = 0; i < N; i++) {
      pts.push({ x: Math.random() * (W || 800), y: Math.random() * (H || 600),
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.4 + 0.6 })
    }
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
      })
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            ctx.strokeStyle = `rgba(123,92,255,${0.14 * (1 - d / 130)})`
            ctx.lineWidth = 0.6
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
          }
        }
        ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, pts[i].r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(123,92,255,0.45)'; ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }} />
}

/* ── Thank You Modal ── */
function ThankYouModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', animation: 'fadeIn .3s ease' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative', maxWidth: '520px', width: '100%', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 0 0 1px rgba(123,92,255,0.35), 0 40px 100px rgba(0,0,0,0.8), 0 0 80px rgba(123,92,255,0.15)', animation: 'slideUp .4s cubic-bezier(0.16,1,0.3,1)' }}
      >
        <img src="/thankyou.webp" alt="Thank you" style={{ width: '100%', display: 'block' }} />
        <div style={{ background: 'linear-gradient(135deg, rgba(10,8,25,0.97) 0%, rgba(18,12,40,0.97) 100%)', padding: '36px 40px', textAlign: 'center', borderTop: '1px solid rgba(123,92,255,0.2)' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '10px', letterSpacing: '-0.02em' }}>Message Received!</h3>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: '28px' }}>
            Our team will be in touch within 24 business hours. We look forward to working with you.
          </p>
          <button onClick={onClose} style={{ padding: '12px 32px', borderRadius: '6px', background: 'linear-gradient(135deg, #7B5CFF 0%, #00FFA3 100%)', border: 'none', color: '#000', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', letterSpacing: '0.05em' }}>
            Close
          </button>
        </div>
        <button onClick={onClose} style={{ position: 'absolute', top: '14px', right: '14px', width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <X size={14} />
        </button>
      </div>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' })
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [focused, setFocused] = useState(null)
  const [chars, setChars] = useState(0)
  const btnRef = useRef(null)
  const sentMarkerRef = useRef(null)

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (e.target.name === 'message') setChars(e.target.value.length)
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSendError(false)
    const SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const PUB_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    const templateParams = {
      from_name:    form.name,
      from_email:   form.email,
      phone:        form.phone  || 'Not provided',
      company:      form.company || 'Not provided',
      service:      form.service || 'Not specified',
      message:      form.message,
      to_name:      form.name,
      to_email:     form.email,
      reply_to:     form.email,
    }
    // The thank-you is shown only after the send actually succeeds. A failure must never
    // masquerade as a delivered enquiry — the visitor keeps their text and gets the truth.
    try {
      await Promise.all([
        emailjs.send(SERVICE, import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID, templateParams, PUB_KEY),
        emailjs.send(SERVICE, import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID,  templateParams, PUB_KEY)
      ])
      setShowModal(true)
      // Recorded only after delivery is confirmed, so analytics never counts a failed send.
      sentMarkerRef.current?.click()
      window.gtag?.('event', 'generate_lead', { form: 'enquiry' })
    } catch (err) {
      console.error('EmailJS error:', err, JSON.stringify(err))
      setSendError(true)
    } finally {
      setLoading(false)
    }
  }
  const handleClose = () => {
    setShowModal(false)
    setForm({ name: '', email: '', phone: '', company: '', service: '', message: '' })
    setChars(0)
  }

  /* Magnetic submit */
  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return
    const onMove = (e) => {
      const r = btn.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      if (Math.sqrt(x * x + y * y) < 120) btn.style.transform = `translate(${x * 0.25}px,${y * 0.25}px)`
      else btn.style.transform = ''
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* Field style */
  const fld = (name) => ({
    width: '100%', boxSizing: 'border-box',
    background: focused === name ? 'rgba(123,92,255,0.07)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === name ? 'rgba(123,92,255,0.7)' : 'rgba(255,255,255,0.1)'}`,
    boxShadow: focused === name ? '0 0 0 3px rgba(123,92,255,0.12), inset 0 1px 0 rgba(255,255,255,0.04)' : 'inset 0 1px 0 rgba(255,255,255,0.03)',
    borderRadius: '10px', padding: '13px 16px', color: 'var(--text)', fontSize: '0.875rem',
    outline: 'none', fontFamily: 'inherit', transition: 'border-color .2s, box-shadow .2s, background .2s',
  })
  const lbl = {
    display: 'block', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.16em',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--mono)', marginBottom: '8px',
  }

  return (
    <>
      {showModal && <ThankYouModal onClose={handleClose} />}
      <span ref={sentMarkerRef} data-conversion="enquiry-sent" hidden />

      {/* ─── CINEMATIC HERO ─── */}
      <section style={{ position: 'relative', minHeight: '52vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#000', paddingTop: '140px' }}>
        <img src="/persontalkingtoai.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, filter: 'brightness(0.65) saturate(0.75)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, transparent 22%, rgba(26,47,80,0.82) 78%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(26,47,80,0.88) 0%, transparent 58%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, var(--bg) 100%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'var(--violet)', marginBottom: '20px', opacity: 0.85 }}>Get In Touch</div>
          <h1 className="disp" style={{ marginBottom: '28px', fontSize: 'clamp(2.2rem, 7vw, 7rem)' }}>
            <span className="t-outline" style={{ display: 'block' }}>BOOK A FREE</span>{' '}
            <span className="t-grad" style={{ display: 'block' }}>CONSULTATION.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '520px', marginBottom: '48px' }}>
            Tell us what takes up your team's time. No obligation, and we'll tell you honestly if AI isn't the right fit.
          </p>
        </div>
      </section>

      {/* ─── MAIN GRID ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="contact-main-grid">

            {/* ─── LEFT INFO PANEL ─── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {/* Image card */}
              <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', marginBottom: '24px', boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(123,92,255,0.15)' }}>
                <img src="/aibridgescreen.webp" alt="AI Bridge Solutions software running on a screen"
                  style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block', filter: 'brightness(0.75) saturate(0.85)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,10,18,0.95) 0%, rgba(7,10,18,0.3) 60%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                  <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', margin: 0, letterSpacing: '0.04em' }}>AI-Powered Solutions</p>
                  <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.5)', margin: '4px 0 0', fontFamily: 'var(--mono)' }}>UK-based team · Mon – Fri, 09:00 – 18:00</p>
                </div>
              </div>

              {/* Contact details */}
              <div style={{
                borderRadius: '14px', overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07)',
                padding: '28px 24px',
                marginBottom: '16px',
              }}>
                <div style={{ fontSize: '0.55rem', fontFamily: 'var(--mono)', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '20px' }}>Contact Details</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {INFO.map(({ icon: Icon, label, href, value, conversion }) => (
                    <div key={label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(123,92,255,0.12)', border: '1px solid rgba(123,92,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={13} style={{ color: 'var(--violet)' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.55rem', fontFamily: 'var(--mono)', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '4px' }}>{label}</div>
                        {href
                          ? <a href={href} data-conversion={conversion} style={{ color: 'var(--text)', fontSize: '0.85rem', lineHeight: 1.5, textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--violet)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}>{value}</a>
                          : <p style={{ color: 'var(--text)', fontSize: '0.85rem', lineHeight: 1.65, whiteSpace: 'pre-line', margin: 0 }}>{value}</p>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why us */}
              <div style={{
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(123,92,255,0.1) 0%, rgba(0,255,163,0.05) 100%)',
                border: '1px solid rgba(123,92,255,0.2)',
                padding: '24px',
              }}>
                <div style={{ fontSize: '0.55rem', fontFamily: 'var(--mono)', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '16px' }}>Why Work With Us?</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {WHY.map(item => (
                    <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--violet)', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.65)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ─── FORM PANEL ─── */}
            <div style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden' }}>
              {/* Gradient border glow */}
              <div style={{ position: 'absolute', inset: '-1px', borderRadius: '19px', background: 'linear-gradient(135deg, rgba(123,92,255,0.5) 0%, rgba(0,255,163,0.2) 50%, rgba(123,92,255,0.1) 100%)', zIndex: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, borderRadius: '17px', overflow: 'hidden', background: 'linear-gradient(150deg, rgba(10,8,28,0.98) 0%, rgba(7,10,22,0.98) 100%)', boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 100px rgba(123,92,255,0.08)' }}>
                <NetCanvas />
                {/* Top accent line */}
                <div style={{ height: '3px', background: 'linear-gradient(90deg, #7B5CFF 0%, #00FFA3 50%, #7B5CFF 100%)', position: 'relative', zIndex: 1 }} />
                <div className="form-inner-pad" style={{ position: 'relative', zIndex: 1, padding: '44px 48px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '36px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00FFA3', boxShadow: '0 0 10px rgba(0,255,163,0.6)' }} />
                    <span style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)' }}>Send Us a Message</span>
                  </div>

                  <form id="enquiry" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-row-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={lbl} htmlFor="enq-name">Full Name *</label>
                        <input id="enq-name" name="name" autoComplete="name" required value={form.name} onChange={handleChange}
                          onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                          placeholder="John Smith" style={fld('name')} />
                      </div>
                      <div>
                        <label style={lbl} htmlFor="enq-email">Email Address *</label>
                        <input id="enq-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange}
                          onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                          placeholder="john@company.com" style={fld('email')} />
                      </div>
                    </div>
                    <div className="form-row-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={lbl} htmlFor="enq-phone">Phone Number (optional)</label>
                        <input id="enq-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange}
                          onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                          placeholder="+44 7700 000000" style={fld('phone')} />
                      </div>
                      <div>
                        <label style={lbl} htmlFor="enq-company">Company Name (optional)</label>
                        <input id="enq-company" name="company" autoComplete="organization" value={form.company} onChange={handleChange}
                          onFocus={() => setFocused('company')} onBlur={() => setFocused(null)}
                          placeholder="Your Company Ltd" style={fld('company')} />
                      </div>
                    </div>
                    <div>
                      <label style={lbl} htmlFor="enq-service">Service of Interest (optional)</label>
                      <select id="enq-service" name="service" value={form.service} onChange={handleChange}
                        onFocus={() => setFocused('service')} onBlur={() => setFocused(null)}
                        style={{ ...fld('service'), color: form.service ? 'var(--text)' : 'rgba(255,255,255,0.25)' }}>
                        <option value="" style={{ background: '#0A0818' }}>Select a service...</option>
                        {SERVICES.map(s => <option key={s} value={s} style={{ background: '#0A0818' }}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="enq-message" style={{ ...lbl, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Message *</span>
                        <span aria-hidden="true" style={{ opacity: chars > 400 ? 1 : 0, transition: 'opacity .3s', color: chars > 500 ? '#ff6b6b' : 'rgba(0,255,163,0.8)', fontSize: '0.58rem', fontFamily: 'var(--mono)' }}>
                          {chars} chars
                        </span>
                      </label>
                      <textarea id="enq-message" name="message" required rows={5} value={form.message} onChange={handleChange}
                        onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                        placeholder="What takes up your team's time? What would you like to automate or improve?"
                        style={{ ...fld('message'), resize: 'vertical' }} />
                    </div>

                    <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, margin: 0 }}>
                      * Required. Free and without obligation. We typically respond within 24 business hours.
                      See how we handle your details in our{' '}
                      <Link to="/privacy" style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'underline' }}>privacy policy</Link>.
                    </p>

                    {/* Submit */}
                    <button ref={btnRef} type="submit" disabled={loading}
                      style={{ position: 'relative', width: '100%', padding: '15px 32px', borderRadius: '10px', border: 'none', cursor: loading ? 'wait' : 'pointer', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em', fontFamily: 'inherit', overflow: 'hidden', transition: 'transform .35s cubic-bezier(0.16,1,0.3,1)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: loading ? 'rgba(14,165,233,0.35)' : 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', boxShadow: loading ? 'none' : '0 8px 32px rgba(14,165,233,0.4), 0 2px 8px rgba(0,0,0,0.3)' }}>
                      {/* shimmer */}
                      {!loading && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)', backgroundSize: '200% 100%', animation: 'shimmer 2.5s infinite' }} />}
                      {loading
                        ? <><div style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.2)', borderTop: '2px solid #fff', borderRadius: '50%', animation: 'spin .7s linear infinite' }} />Sending...</>
                        : <><Send size={15} /><span>Request my free consultation</span></>
                      }
                    </button>
                    {sendError && (
                      <div role="alert" style={{ padding: '14px 16px', borderRadius: '10px', border: '1px solid rgba(255,107,107,0.4)', background: 'rgba(255,107,107,0.08)', fontSize: '0.82rem', color: '#ffb4b4', lineHeight: 1.5 }}>
                        Your message could not be sent — nothing has been delivered. Your text is preserved above;
                        please try again, or email us directly at{' '}
                        <a href={EMAIL_HREF} data-conversion="click-email" style={{ color: '#ff8f8f', fontWeight: 600 }}>{EMAIL}</a>.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
