import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const BG = '#07070F'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
  backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)',
  border: '1px solid rgba(255,255,255,0.14)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 24px 64px rgba(0,0,0,0.6)',
}

const silverPremium = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 100%)',
  backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)',
  border: '1px solid rgba(255,255,255,0.18)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), 0 32px 80px rgba(0,0,0,0.65)',
}

const PILLARS = [
  { n: '01', title: 'AI Strategy Roadmaps',    text: 'A clear, costed plan for AI adoption aligned with your business objectives and team capacity.' },
  { n: '02', title: 'Digital Transformation',  text: 'End-to-end guidance on modernising legacy systems, culture, and processes for the AI era.' },
  { n: '03', title: 'Architecture Design',     text: 'Scalable, secure technology blueprints designed by senior architects with deep AI expertise.' },
  { n: '04', title: 'Technology Audits',       text: 'An honest assessment of your current stack — identifying risk, waste, and untapped opportunity.' },
]

const STEPS = [
  { n: '01', label: 'Discovery Call',    sub: 'Understand your current state, pain points and ambitions' },
  { n: '02', label: 'Assessment',        sub: 'Audit technology, processes, and team capability in depth' },
  { n: '03', label: 'Roadmap Delivery',  sub: 'Present a prioritised, budgeted transformation plan' },
  { n: '04', label: 'Implementation',    sub: 'Optional hands-on delivery and change management support' },
  { n: '05', label: 'Quarterly Review',  sub: 'Keep your strategy ahead of the market, indefinitely' },
]

export default function TechnologyConsulting() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.52, filter: 'brightness(0.72) saturate(0.6)' }}
        />
        {/* vertical shimmer lines */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, transparent 1px, transparent 180px, rgba(255,255,255,0.025) 180px)', zIndex: 1 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 20%, rgba(0,0,0,0.85) 83%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 72%, rgba(0,0,0,0.92) 100%)' }} />
        {/* white lens ring */}
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
        </svg>
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.45)', marginBottom: '20px' }}>06 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '6px' }}>TECHNOLOGY</span>{' '}
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '36px', background: 'linear-gradient(90deg,#e2e8f0 0%,#94a3b8 50%,#e2e8f0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>CONSULTING</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(255,255,255,0.2)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── IMAGE + GLASS PANEL (reversed) ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '45% 55%', minHeight: '580px' }}>
          <div className="svc-pg-panel" style={{ ...silverPremium, margin: '48px 0 48px 48px', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.4)', marginBottom: '22px' }}>Service Pillars</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '32px' }}>Senior AI strategy you can act on</h2>
            {PILLARS.map(({ n, title, text }) => (
              <div key={n} style={{ display: 'flex', gap: '18px', marginBottom: '20px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '0.55rem', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.3)', flexShrink: 0, marginTop: '4px' }}>{n}</span>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Modern office where a technology consulting session takes place" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.62) saturate(0.6)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to left, transparent 50%, rgba(7,7,15,1) 100%)' }}/>
          </div>
        </div>
      </section>

      {/* ── ENGAGEMENT MODEL + CTA ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.28)', marginBottom: '48px' }}>Engagement Model</div>
          <div className="svc-pg-engage-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start', marginBottom: '10px' }}>
            <div>
              {STEPS.map(({ n, label, sub }) => (
                <div key={n} style={{ display: 'flex', gap: '18px', marginBottom: '24px', alignItems: 'flex-start', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '0.55rem', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.4)' }}>{n}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.42)', lineHeight: 1.6 }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ ...silverPremium, borderRadius: '12px', padding: '48px' }}>
              <div style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '16px' }}>No Obligation</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '18px', lineHeight: 1.3 }}>Free 60-minute strategy call</h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, marginBottom: '36px' }}>
                Speak directly with a senior AI strategist. We'll review your technology landscape and walk you through what a credible transformation roadmap looks like for your organisation.
              </p>
              <Link to="/contact" data-conversion="cta-consultation-technology-consulting-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '14px 28px', borderRadius: '4px', background: '#fff', color: '#000', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.04em', textDecoration: 'none' }}>
                {PRIMARY_CTA} <ArrowRight size={13}/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceExtras slug="technology-consulting" accent={'#0EA5E9'} />
    </>
  )
}

