import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const ACCENT = '#8B5CF6'
const BG = '#04030E'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.11)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.6)',
}

const TECH = ['React / Next.js', 'Node.js / Python', 'PostgreSQL / MongoDB', 'AWS / Azure / GCP', 'Docker / Kubernetes', 'LangChain / OpenAI', 'REST & GraphQL APIs', 'Stripe / Payments']

const PHASES = [
  { n: '01', title: 'Discovery',  text: 'Requirements workshop, technical scoping, and system design before a single line of code.' },
  { n: '02', title: 'Build',      text: 'Two-week agile sprints with live demos so you see progress and can redirect early.' },
  { n: '03', title: 'QA',         text: 'Automated test suites, security review, and full integration with your existing tools.' },
  { n: '04', title: 'Deploy',     text: 'CI/CD pipeline, monitoring setup, and an ongoing support SLA that fits your needs.' },
]

export default function CustomSoftware() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, filter: 'brightness(0.7) saturate(0.8)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 18%, rgba(0,0,0,0.88) 82%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 70%, rgba(0,0,0,0.94) 100%)' }} />
        {/* decorative code lines right side */}
        <div style={{ position: 'absolute', top: '20%', right: '5%', fontFamily: 'var(--mono)', fontSize: '0.7rem', lineHeight: 2.2, color: 'rgba(139,92,246,0.15)', pointerEvents: 'none', userSelect: 'none', zIndex: 1, textAlign: 'right' }}>
          {['const ai = new AIBridge()', 'await ai.analyse(data)', 'return ai.automate(flow)', '// bespoke. scalable. fast.'].map((l, i) => <div key={i}>{l}</div>)}
        </div>
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(139,92,246,0.14)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(139,92,246,0.14)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(139,92,246,0.14)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(139,92,246,0.14)" strokeWidth="0.8"/>
        </svg>
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '20px', opacity: 0.9 }}>05 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '6px' }}>CUSTOM</span>{' '}
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '36px', WebkitTextStroke: '1px rgba(139,92,246,0.6)', color: 'transparent' }}>SOFTWARE</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(139,92,246,0.35)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── IMAGE + GLASS PANEL ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '55% 45%', minHeight: '580px' }}>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Developer writing code for a custom software project" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.65) saturate(0.75)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 55%, rgba(4,3,14,1) 100%)' }}/>
          </div>
          <div className="svc-pg-panel" style={{ ...silver, margin: '48px 48px 48px 0', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '1px solid rgba(139,92,246,0.15)' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'rgba(139,92,246,0.55)', marginBottom: '18px' }}>// AI Bridge — bespoke software</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>Built for you. Built to last.</h2>
            <div style={{ width: '36px', height: '1px', background: ACCENT, marginBottom: '28px', opacity: 0.55 }}/>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {TECH.map(t => (
                <span key={t} style={{ padding: '6px 13px', borderRadius: '100px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--mono)' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BUILD PHASES + CTA ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.28)', marginBottom: '48px' }}>How We Build</div>
          <div className="svc-pg-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px', marginBottom: '10px' }}>
            {PHASES.map(({ n, title, text }) => (
              <div key={n} style={{ ...silver, borderRadius: '10px', padding: '28px 20px' }}>
                <div style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '18px', letterSpacing: '0.1em', opacity: 0.6 }}>{n}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>{title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.44)', lineHeight: 1.7, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
          <div className="svc-pg-cta-bar" style={{ ...silver, borderRadius: '10px', padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', border: '1px solid rgba(139,92,246,0.18)' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', margin: 0 }}>Tell us what you need to build — free 45-minute scoping call.</p>
            <Link to="/contact" data-conversion="cta-consultation-custom-software-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 26px', borderRadius: '4px', background: ACCENT, color: '#fff', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.04em', textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
              {PRIMARY_CTA} <ArrowRight size={13}/>
            </Link>
          </div>
        </div>
      </section>

      <ServiceExtras slug="custom-software" accent={ACCENT} />
    </>
  )
}
