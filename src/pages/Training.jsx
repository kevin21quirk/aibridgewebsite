import { useState } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { ArrowRight, Check, Clock3, Home, GraduationCap, Send } from 'lucide-react'

const COURSES = [
  { n: '01', title: 'AI Foundations for Business Leaders', tag: 'Beginner · 2 Days · Online / In-Person', desc: 'Understand how AI works, where it creates value, and how to build an AI-ready organisation — no technical background required.', modules: ['Introduction to AI & ML', 'AI Use Cases by Industry', 'Building an AI Strategy', 'ROI & Risk Assessment'], price: 'From £495' },
  { n: '02', title: 'AI-Powered Workflow Automation', tag: 'Intermediate · 3 Days · Online / In-Person', desc: 'Learn to design, implement and manage automated business workflows using cutting-edge AI tools and platforms.', modules: ['Process Analysis & Mapping', 'RPA Tools & Platforms', 'AI Decision Engines', 'Deployment & Monitoring'], price: 'From £795' },
  { n: '03', title: 'Data Analytics & AI Insights', tag: 'Intermediate · 3 Days · Online / In-Person', desc: 'Master data-driven decision making using AI analytics tools, from dashboard creation to predictive modelling.', modules: ['Data Literacy Essentials', 'AI Analytics Platforms', 'Predictive Modelling', 'Presenting Insights'], price: 'From £795' },
  { n: '04', title: 'AI Cybersecurity & Risk Management', tag: 'Advanced · 4 Days · In-Person', desc: 'Equip your security teams with AI-powered threat detection, response frameworks and compliance best practices.', modules: ['Threat Landscape & AI', 'AI Detection Systems', 'Incident Response', 'Compliance & Governance'], price: 'From £1,195' },
  { n: '05', title: 'Machine Learning for Developers', tag: 'Advanced · 5 Days · Online', desc: 'Hands-on ML training covering model selection, training, evaluation and deployment in production environments.', modules: ['Python for ML', 'Supervised & Unsupervised Learning', 'Neural Networks & Deep Learning', 'MLOps & Deployment'], price: 'From £1,495' },
  { n: '06', title: 'AI Leadership & Digital Transformation', tag: 'Executive · 1 Day · In-Person / Virtual', desc: 'Designed for C-suite executives — navigate AI-driven transformation, governance, ethics and competitive strategy.', modules: ['AI Governance & Ethics', 'Digital Transformation Strategy', 'Managing AI Teams', 'Competitive AI Advantage'], price: 'From £995' },
]

const FORMATS = [
  { title: 'Online Learning', desc: 'Self-paced modules accessible 24/7 with live Q&A sessions and community access.' },
  { title: 'In-Person Workshops', desc: 'Immersive group training at our Northamptonshire HQ or your premises nationwide.' },
  { title: 'Live Virtual Classes', desc: 'Real-time instruction with our expert trainers via video conference, interactive and engaging.' },
  { title: 'Bespoke Corporate', desc: "Fully tailored programmes designed around your team's specific roles and objectives." },
]

const tag = { fontSize: '0.65rem', color: 'var(--violet)', fontFamily: 'var(--mono)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px', display: 'block' }
const pill = { fontSize: '0.7rem', padding: '4px 10px', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text-dim)', fontFamily: 'var(--mono)' }

const LEVELS = [
  { name: 'Beginner', desc: 'No experience needed. What AI actually is, what it can and cannot do, and your first guided use of real AI tools.', covers: ['Understanding AI in plain English', 'Your first conversations with AI', 'Everyday uses: writing, planning, research', 'Staying safe and spotting AI mistakes'] },
  { name: 'Intermediate', desc: 'For people already using AI who want real productivity. Practical workflows, better prompting and creating content.', covers: ['Prompting that gets consistent results', 'AI tools like Devin for real tasks', 'Creating documents, images and content', 'Simple automations that save hours'] },
  { name: 'Expert', desc: 'Push the boundaries: media generation, videos, multi-step workflows and building your own apps with AI.', covers: ['Creating videos and media with AI', 'Multi-step AI workflows', 'Building small apps and tools', 'AI agents working on your behalf'] },
]

const STEPS = [
  { n: '1', title: 'Book your session', desc: 'Use the booking form below — tell us your level, where you are and when suits you. We confirm a time by email or phone.' },
  { n: '2', title: 'We come to you', desc: 'A member of the AI Bridge Solutions team arrives at your property with everything needed for the session.' },
  { n: '3', title: 'Your personal login', desc: 'We create your own account on our training platform right there with you — your private space to learn in.' },
  { n: '4', title: 'A guided hour', desc: 'The platform guides the session step by step at your level — and stays yours to practise with afterwards.' },
]

const inputStyle = {
  width: '100%', padding: '13px 16px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
  borderRadius: '6px', color: 'var(--text)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
}
const labelStyle = { display: 'block', fontSize: '0.7rem', fontFamily: 'var(--mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '8px' }

function BookingForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', level: 'Beginner', date: '', location: '', notes: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const change = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const PUB_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    const message = [
      'PERSONAL AI TUITION — BOOKING REQUEST',
      `Level: ${form.level}`,
      `Preferred date/time: ${form.date || 'Flexible'}`,
      `Location / area: ${form.location}`,
      form.notes ? `Notes: ${form.notes}` : null,
    ].filter(Boolean).join('\n')
    const params = {
      from_name: form.name, from_email: form.email, phone: form.phone || 'Not provided',
      company: 'Personal tuition', service: 'Personal AI Tuition — booking request', message,
      to_name: form.name, to_email: form.email, reply_to: form.email,
    }
    setSent(true)
    setError(false)
    Promise.all([
      emailjs.send(SERVICE, import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID, params, PUB_KEY),
      emailjs.send(SERVICE, import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID, params, PUB_KEY),
    ]).catch(() => setError(true))
  }

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 24px' }}>
        <span style={{ display: 'inline-flex', width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.4)', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
          <Check size={24} color="#0EA5E9" />
        </span>
        <h3 className="h3" style={{ marginBottom: '12px' }}>Booking request sent</h3>
        <p className="lead" style={{ fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto' }}>
          Thank you — we&apos;ll be in touch shortly to confirm your session time.
          {error && " (If you do not hear from us within a working day, please email support@aibridgesolutions.co.uk directly.)"}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '18px' }} className="booking-form-grid">
      <div>
        <label htmlFor="bk-name" style={labelStyle}>Your name *</label>
        <input id="bk-name" name="name" required value={form.name} onChange={change} style={inputStyle} />
      </div>
      <div>
        <label htmlFor="bk-email" style={labelStyle}>Email *</label>
        <input id="bk-email" name="email" type="email" required value={form.email} onChange={change} style={inputStyle} />
      </div>
      <div>
        <label htmlFor="bk-phone" style={labelStyle}>Phone</label>
        <input id="bk-phone" name="phone" type="tel" value={form.phone} onChange={change} style={inputStyle} />
      </div>
      <div>
        <label htmlFor="bk-level" style={labelStyle}>Level *</label>
        <select id="bk-level" name="level" value={form.level} onChange={change} style={{ ...inputStyle, appearance: 'auto' }}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
          <option>Not sure — advise me</option>
        </select>
      </div>
      <div>
        <label htmlFor="bk-date" style={labelStyle}>Preferred date / time</label>
        <input id="bk-date" name="date" value={form.date} onChange={change} placeholder="e.g. Weekday evenings" style={inputStyle} />
      </div>
      <div>
        <label htmlFor="bk-location" style={labelStyle}>Your location / area *</label>
        <input id="bk-location" name="location" required value={form.location} onChange={change} placeholder="Town or postcode area" style={inputStyle} />
      </div>
      <div style={{ gridColumn: '1 / -1' }}>
        <label htmlFor="bk-notes" style={labelStyle}>Anything we should know?</label>
        <textarea id="bk-notes" name="notes" rows={3} value={form.notes} onChange={change} placeholder="What would you like to get out of the session?" style={{ ...inputStyle, resize: 'vertical' }} />
      </div>
      <div style={{ gridColumn: '1 / -1' }}>
        <button type="submit" className="btn btn-fill"><span>Request booking</span><Send size={15} /></button>
      </div>
    </form>
  )
}

export default function Training() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/lightbulb.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.75) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 30%, rgba(26,47,80,0.5) 58%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>AI Training Academy</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>UPSKILL YOUR</span>{' '}
            <span style={{ display: 'block', color: 'var(--text)' }}>TEAM WITH</span>{' '}
            <span className="t-grad" style={{ display: 'block' }}>AI EXPERTISE.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '540px', marginBottom: '40px' }}>
            From executive briefings to hands-on developer bootcamps, our AI training programmes equip every level of your organisation to thrive in the age of AI.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/contact" data-conversion="cta-contact-training-1" className="btn btn-fill"><span>Enquire about training</span><ArrowRight size={16} /></Link>
            <a href="#courses" className="btn btn-line"><span>Browse courses</span></a>
          </div>
        </div>
      </section>

      {/* ─── PERSONAL AI TUITION ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '16px' }}>New — One-to-One Tuition</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
            <h2 className="h1" style={{ maxWidth: '640px' }}>Personal AI Lessons at Your Home or Office</h2>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, background: 'linear-gradient(130deg,#0EA5E9 0%,#E0F4FF 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>£20</div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '6px' }}>per hour · one-to-one</div>
            </div>
          </div>
          <p className="lead" style={{ maxWidth: '680px', marginBottom: '48px' }}>
            Individual one-hour AI lessons, tailored to your level and taught at your property. A member of the
            AI Bridge Solutions team comes to you, sets up your personal login to our training platform, and guides
            you through a structured one-hour session — step by step, at your pace.
          </p>

          {/* How it works */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1px', background: 'var(--border)', marginBottom: '64px' }}>
            {STEPS.map(({ n, title, desc }) => (
              <div key={n} style={{ background: 'var(--bg)', padding: '32px 28px' }}>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--mono)', color: 'var(--violet)', letterSpacing: '0.2em', marginBottom: '14px' }}>STEP {n}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>

          {/* Levels */}
          <div className="label" style={{ marginBottom: '32px' }}>Choose Your Level</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '64px' }}>
            {LEVELS.map(({ name, desc, covers }) => (
              <div key={name} style={{ border: '1px solid var(--border)', borderRadius: '10px', padding: '32px 28px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                  <GraduationCap size={18} color="#0EA5E9" />
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.01em' }}>{name}</h3>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-dim)', lineHeight: 1.65, marginBottom: '20px' }}>{desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {covers.map((c) => (
                    <li key={c} style={{ display: 'flex', gap: '9px', fontSize: '0.82rem', color: 'var(--text-dim)', alignItems: 'flex-start' }}>
                      <Check size={14} color="#0EA5E9" style={{ flexShrink: 0, marginTop: '2px' }} />{c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Facts strip */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', padding: '24px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: '64px' }}>
            {[
              { icon: Clock3, text: 'Sessions last approximately one hour' },
              { icon: Home, text: 'Taught at your home or office — we come to you' },
              { icon: GraduationCap, text: 'Covers understanding AI, AI tools like Devin, creating media, videos, content, workflows and apps' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-dim)', maxWidth: '340px' }}>
                <Icon size={16} color="#0EA5E9" style={{ flexShrink: 0 }} />{text}
              </div>
            ))}
          </div>

          {/* Booking form */}
          <div id="book-lesson" style={{ maxWidth: '760px' }}>
            <div className="label" style={{ marginBottom: '16px' }}>Book a Session</div>
            <h3 className="h2" style={{ marginBottom: '14px' }}>Request your one-hour lesson</h3>
            <p className="lead" style={{ fontSize: '0.9rem', marginBottom: '36px' }}>
              Tell us your level and where you are — we&apos;ll confirm a time by email or phone. £20 per hour, paid on the day.
              Already have a training platform login?{' '}
              <a href="https://aibridgetraining.vercel.app/login" target="_blank" rel="noopener noreferrer" style={{ color: '#0EA5E9', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Sign in here</a>.
            </p>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* ─── COURSES ─── */}
      <section id="courses" style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '48px' }}>Course Catalogue</div>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {COURSES.map(({ n, title, tag: t, desc, modules, price }) => (
              <div key={n} className="course-row" style={{ padding: '36px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="course-row-num" style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.15em', paddingTop: '4px' }}>{n}</div>
                <div>
                  <span style={tag}>{t}</span>
                  <h3 className="h3" style={{ marginBottom: '12px' }}>{title}</h3>
                  <p className="lead" style={{ fontSize: '0.88rem', marginBottom: '16px' }}>{desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {modules.map((m) => <span key={m} style={pill}>{m}</span>)}
                  </div>
                </div>
                <div className="course-row-price" style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{price}</div>
                  <Link to="/contact" data-conversion="cta-contact-training-2" className="btn btn-fill" style={{ fontSize: '0.78rem', padding: '10px 18px' }}>
                    <span>Enquire</span><ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FORMATS ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div style={{ marginBottom: '60px' }}>
            <div className="label" style={{ marginBottom: '16px' }}>Delivery Options</div>
            <h2 className="h1">Training Your Way</h2>
          </div>
          <div className="training-formats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)' }}>
            {FORMATS.map(({ title, desc }) => (
              <div key={title} style={{ background: 'var(--bg-2)', padding: '48px 40px' }}>
                <h3 className="h3" style={{ marginBottom: '14px' }}>{title}</h3>
                <p className="lead" style={{ fontSize: '0.9rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ maxWidth: '680px' }}>
            <div className="label" style={{ marginBottom: '24px' }}>Get Started</div>
            <h2 className="h1" style={{ marginBottom: '28px' }}>Ready to Become AI-Powered?</h2>
            <p className="lead" style={{ marginBottom: '40px' }}>
              Contact us to discuss group bookings, bespoke corporate programmes or individual course enrolment. We'll tailor a programme to your team.
            </p>
            <Link to="/contact" data-conversion="cta-contact-training-3" className="btn btn-fill"><span>Book training now</span><ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
