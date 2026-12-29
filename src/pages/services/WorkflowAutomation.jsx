import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const ACCENT = '#F59E0B'
const BG = '#05060D'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.13)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 24px 64px rgba(0,0,0,0.6)',
}

const STEPS = [
  { n: '01', title: 'Analyse',  text: 'Map every process to uncover bottlenecks and automation opportunities.' },
  { n: '02', title: 'Design',   text: 'Architect AI and RPA pipelines tailored to your exact tech stack.' },
  { n: '03', title: 'Deploy',   text: 'Implement with minimal disruption and comprehensive testing.' },
  { n: '04', title: 'Optimise', text: 'Monitor, refine, and scale automation across the organisation.' },
]

export default function WorkflowAutomation() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.62, filter: 'brightness(0.8) saturate(0.9)' }}
        />
        {/* vignette layers */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 20%, rgba(0,0,0,0.82) 85%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 72%, rgba(0,0,0,0.9) 100%)' }} />
        {/* lens ring */}
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(255,255,255,0.17)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"/>
        </svg>
        {/* back link */}
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        {/* centered text */}
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '20px', opacity: 0.9 }}>01 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '6px' }}>WORKFLOW</span>{' '}
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '36px', WebkitTextStroke: '1px rgba(245,158,11,0.55)', color: 'transparent' }}>AUTOMATION</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(255,255,255,0.2)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── IMAGE + GLASS PANEL ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '55% 45%', minHeight: '580px' }}>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Close-up of a circuit board, representing automated business workflows" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.7) contrast(1.1) saturate(0.8)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 55%, rgba(5,6,13,1) 100%)' }}/>
          </div>
          <div className="svc-pg-panel" style={{ ...silver, margin: '48px 48px 48px 0', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '22px', opacity: 0.85 }}>What We Automate</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>Free your team from work machines should handle</h2>
            <div style={{ width: '36px', height: '1px', background: ACCENT, marginBottom: '28px', opacity: 0.6 }}/>
            {['Invoice & document processing', 'CRM and ERP synchronisation', 'Customer onboarding flows', 'HR & compliance workflows', 'Reporting and data pipelines', 'Multi-system API orchestration'].map(f => (
              <div key={f} style={{ display: 'flex', gap: '12px', marginBottom: '11px', alignItems: 'flex-start' }}>
                <span style={{ color: ACCENT, fontSize: '0.7rem', flexShrink: 0, marginTop: '3px' }}>—</span>
                <span style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.5 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS STEPS ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.28)', marginBottom: '48px' }}>The Process</div>
          <div className="svc-pg-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px', marginBottom: '10px' }}>
            {STEPS.map(({ n, title, text }) => (
              <div key={n} style={{ ...silver, borderRadius: '10px', padding: '28px 20px' }}>
                <div style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '18px', letterSpacing: '0.1em', opacity: 0.65 }}>{n}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>{title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.44)', lineHeight: 1.7, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
          {/* CTA bar */}
          <div className="svc-pg-cta-bar" style={{ ...silver, borderRadius: '10px', padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', margin: 0 }}>Ready to eliminate manual work from your business?</p>
            <Link to="/contact" data-conversion="cta-consultation-workflow-automation-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 26px', borderRadius: '4px', background: ACCENT, color: '#000', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.04em', textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
              {PRIMARY_CTA} <ArrowRight size={13}/>
            </Link>
          </div>
        </div>
      </section>

      <ServiceExtras slug="workflow-automation" accent={ACCENT} />
    </>
  )
}
