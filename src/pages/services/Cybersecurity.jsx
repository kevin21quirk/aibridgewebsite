import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const ACCENT = '#10B981'
const BG = '#020906'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.11)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.65)',
}

const THREATS = [
  ['Average UK data breach cost', '£3.4 million'],
  ['UK businesses hit annually', '32%'],
  ['Days to detect a breach (avg)', '204 days'],
  ['Risk reduction with AI monitoring', '~70%'],
]

export default function Cybersecurity() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, filter: 'brightness(0.7) saturate(0.6) hue-rotate(100deg)' }}
        />
        {/* grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(0deg, rgba(16,185,129,0.04) 0px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, rgba(16,185,129,0.04) 0px, transparent 1px, transparent 80px)` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 18%, rgba(0,0,0,0.88) 82%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 20%, transparent 72%, rgba(0,0,0,0.95) 100%)' }} />
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(16,185,129,0.22)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(16,185,129,0.15)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(16,185,129,0.15)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(16,185,129,0.15)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(16,185,129,0.15)" strokeWidth="0.8"/>
        </svg>
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '20px', opacity: 0.9 }}>03 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '6px' }}>CYBER</span>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '36px', WebkitTextStroke: '1px rgba(16,185,129,0.6)', color: 'transparent' }}>SECURITY</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(16,185,129,0.3)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── IMAGE + GLASS PANEL ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '55% 45%', minHeight: '580px' }}>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1550751827-4bd374173054?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Code on a screen, representing AI-assisted threat monitoring" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.6) saturate(0.7) hue-rotate(80deg)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 55%, rgba(2,9,6,1) 100%)' }}/>
          </div>
          <div className="svc-pg-panel" style={{ ...silver, margin: '48px 48px 48px 0', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '1px solid rgba(16,185,129,0.15)' }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '22px', opacity: 0.85 }}>Defence Layers</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>Your defences, always on</h2>
            <div style={{ width: '36px', height: '1px', background: ACCENT, marginBottom: '28px', opacity: 0.5 }}/>
            {['24/7 AI threat monitoring', 'Anomaly detection & behavioural analysis', 'GDPR & ISO 27001 compliance', 'Incident response & forensics', 'Endpoint & cloud protection', 'Penetration testing'].map(f => (
              <div key={f} style={{ display: 'flex', gap: '12px', marginBottom: '11px', alignItems: 'flex-start' }}>
                <span style={{ color: ACCENT, fontSize: '0.7rem', flexShrink: 0, marginTop: '3px' }}>—</span>
                <span style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THREAT STATS + CTA ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.28)', marginBottom: '48px' }}>The Threat Landscape</div>
          <div style={{ marginBottom: '10px' }}>
            {THREATS.map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px', borderBottom: '1px solid rgba(16,185,129,0.08)', ...silver, borderRadius: 0, boxShadow: 'none', border: 'none', borderBottom: '1px solid rgba(16,185,129,0.08)', backdropFilter: 'none' }}>
                <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)' }}>{label}</span>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: ACCENT, fontFamily: 'var(--mono)' }}>{val}</span>
              </div>
            ))}
          </div>
          <div className="svc-pg-cta-bar" style={{ ...silver, borderRadius: '10px', padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', border: '1px solid rgba(16,185,129,0.18)' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', margin: 0 }}>Get a free security posture assessment today.</p>
            <Link to="/contact" data-conversion="cta-consultation-cybersecurity-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 26px', borderRadius: '4px', background: ACCENT, color: '#000', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.04em', textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
              {PRIMARY_CTA} <ArrowRight size={13}/>
            </Link>
          </div>
        </div>
      </section>

      <ServiceExtras slug="cybersecurity" accent={ACCENT} />
    </>
  )
}
