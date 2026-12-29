import { Link } from 'react-router-dom'
import ServiceExtras from '../../components/ServiceExtras'
import { PRIMARY_CTA } from '../../data/site'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const ACCENT = '#E879F9'
const BG = '#04040F'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.13)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 24px 64px rgba(0,0,0,0.6)',
}

export default function DigitalMarketing() {
  return (
    <>
      {/* ── CINEMATIC HERO ── */}
      <section className="svc-hero-full" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <img
          src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1920&q=80"
          alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.58, filter: 'brightness(0.75) saturate(1.1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 22%, rgba(0,0,0,0.85) 85%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 20%, transparent 72%, rgba(0,0,0,0.92) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 30%, rgba(232,121,249,0.08) 0%, transparent 55%)' }} />
        <svg width="480" height="480" viewBox="0 0 480 480" style={{ position: 'absolute', pointerEvents: 'none', zIndex: 2 }}>
          <circle cx="240" cy="240" r="238" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.8"/>
          <line x1="240" y1="0" x2="240" y2="22" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
          <line x1="240" y1="458" x2="240" y2="480" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
          <line x1="0" y1="240" x2="22" y2="240" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
          <line x1="458" y1="240" x2="480" y2="240" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
        </svg>
        <Link to="/services" style={{ position: 'absolute', top: '88px', left: '40px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.45)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--mono)', textDecoration: 'none', zIndex: 10 }}>
          <ArrowLeft size={10}/> Services
        </Link>
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
          <p style={{ fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '20px', opacity: 0.9 }}>02 — AI Bridge Solutions</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, WebkitTextStroke: '1px rgba(232,121,249,0.5)', color: 'transparent', marginBottom: '6px' }}>DIGITAL</span>{' '}
            <span style={{ display: 'block', fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color: '#fff', marginBottom: '36px' }}>MARKETING</span>
          </h1>
          <div style={{ width: '1px', height: '48px', background: 'rgba(255,255,255,0.2)', margin: '0 auto' }}/>
        </div>
      </section>

      {/* ── GLASS PANEL + IMAGE (reversed layout) ── */}
      <section style={{ background: BG, padding: 0 }}>
        <div className="svc-pg-split" style={{ display: 'grid', gridTemplateColumns: '45% 55%', minHeight: '580px' }}>
          <div className="svc-pg-panel" style={{ ...silver, margin: '48px 0 48px 48px', borderRadius: '12px', padding: '52px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: ACCENT, marginBottom: '22px', opacity: 0.85 }}>AI-Powered Channels</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>Every channel. One intelligent strategy.</h2>
            <div style={{ width: '36px', height: '1px', background: ACCENT, marginBottom: '28px', opacity: 0.6 }}/>
            {['Paid Search & Shopping Ads', 'Social Media Advertising', 'Programmatic Display', 'Email Marketing Automation', 'SEO & Organic Growth', 'Content Generation at Scale'].map(f => (
              <div key={f} style={{ display: 'flex', gap: '12px', marginBottom: '11px', alignItems: 'flex-start' }}>
                <span style={{ color: ACCENT, fontSize: '0.7rem', flexShrink: 0, marginTop: '3px' }}>—</span>
                <span style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.5 }}>{f}</span>
              </div>
            ))}
          </div>
          <div className="svc-pg-img" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
              loading="lazy" alt="Marketing analytics dashboard showing campaign performance" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.65) saturate(0.9)' }}/>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to left, transparent 50%, rgba(4,4,15,1) 100%)' }}/>
          </div>
        </div>
      </section>

      {/* ── STATS + CTA ── */}
      <section style={{ background: BG, padding: 'var(--section) 0' }}>
        <div className="c">
          <div className="svc-pg-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '10px' }}>
            {[['Targeting', 'AI audience segmentation that finds buyers before they find you.'], ['Optimisation', 'Live bid and creative testing driven by machine learning signals.'], ['Attribution', 'Full-funnel ROI from first impression to closed deal.']].map(([t, d]) => (
              <div key={t} style={{ ...silver, borderRadius: '10px', padding: '36px 28px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>{t}</h3>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.44)', lineHeight: 1.7, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <div className="svc-pg-cta-bar" style={{ ...silver, borderRadius: '10px', padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', margin: 0 }}>Get a free marketing performance audit — no strings attached.</p>
            <Link to="/contact" data-conversion="cta-consultation-digital-marketing-bar" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 26px', borderRadius: '4px', background: ACCENT, color: '#000', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.04em', textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>
              {PRIMARY_CTA} <ArrowRight size={13}/>
            </Link>
          </div>
        </div>
      </section>

      <ServiceExtras slug="digital-marketing" accent={ACCENT} />
    </>
  )
}

