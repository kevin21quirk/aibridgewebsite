import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const ACCENT = '#06B6D4'
const BG = '#020C14'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.12)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.6)',
}

const BARS = [40,65,50,82,60,92,72,88,55,96,78,100]

export default function DataAnalytics() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55, filter: 'brightness(0.7) saturate(0.85)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 20%, rgba(0,0,0,0.86) 84%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 72%, rgba(0,0,0,0.92) 100%)' }} />
        {/* decorative bars bottom-right */}
        <div style={{ position: 'absolute', bottom: 0, right: '8%', display: 'flex', alignItems: 'flex-end', gap: '5px', opacity: 0.09, pointerEvents: 'none', zIndex: 1 }}>
          {BARS.map((h,i) => <div key={i} style={{ width: '20px', height: `${h*2.8}px`, background: `linear-gradient(to top, ${ACCENT}, rgba(6,182,212,0.3))`, borderRadius: '2px 2px 0 0' }}/>)}
        </div>
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(6,182,212,0.2)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(6,182,212,0.14)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(6,182,212,0.14)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(6,182,212,0.14)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(6,182,212,0.14)" strokeWidth="0.8"/>
        </svg>
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '20px', opacity: 0.9 }}>04 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, WebkitTextStroke: '1px rgba(6,182,212,0.55)', color: 'transparent', marginBottom: '6px' }}>DATA</span>{' '}
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '36px' }}>ANALYTICS</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(6,182,212,0.3)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── GLASS PANEL + IMAGE (reversed) ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '45% 55%', minHeight: '580px' }}>
          <div className="svc-pg-panel" style={{ ...silver, margin: '48px 0 48px 48px', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '1px solid rgba(6,182,212,0.15)' }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '22px', opacity: 0.85 }}>Core Capabilities</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>Turn raw data into confident decisions</h2>
            <div style={{ width: '36px', height: '1px', background: ACCENT, marginBottom: '28px', opacity: 0.5 }}/>
            {['Unified data lake architecture', 'Predictive modelling & forecasting', 'Real-time executive dashboards', 'Self-serve business intelligence', 'Data quality & governance', 'ML model deployment & monitoring'].map(f => (
              <div key={f} style={{ display: 'flex', gap: '12px', marginBottom: '11px', alignItems: 'flex-start' }}>
                <span style={{ color: ACCENT, fontSize: '0.7rem', flexShrink: 0, marginTop: '3px' }}>—</span>
                <span style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{f}</span>
              </div>
            ))}
          </div>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Charts and graphs on a data analytics dashboard" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.6) saturate(0.8)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to left, transparent 50%, rgba(2,12,20,1) 100%)' }}/>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES + CTA ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: 'rgba(255,255,255,0.28)', marginBottom: '48px' }}>Industries We Serve</div>
          <div className="svc-pg-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '10px' }}>
            {['Financial Services', 'Retail & E-commerce', 'Healthcare', 'Manufacturing', 'Professional Services', 'Property & Construction'].map(i => (
              <div key={i} style={{ ...silver, borderRadius: '10px', padding: '24px 28px' }}>
                <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>{i}</span>
              </div>
            ))}
          </div>
          <div className="svc-pg-cta-bar" style={{ ...silver, borderRadius: '10px', padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', border: '1px solid rgba(6,182,212,0.18)' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', margin: 0 }}>Free 60-minute data strategy session — map your biggest opportunities.</p>
            <Link to="/contact" data-conversion="cta-consultation-data-analytics-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 26px', borderRadius: '4px', background: ACCENT, color: '#000', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.04em', textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
              {PRIMARY_CTA} <ArrowRight size={13}/>
            </Link>
          </div>
        </div>
      </section>

      <ServiceExtras slug="data-analytics" accent={ACCENT} />
    </>
  )
}

