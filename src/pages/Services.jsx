import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Faq from '../components/Faq'
import { SERVICES } from '../data/services'
import { CTA_NOTE, EMAIL, EMAIL_HREF, GENERAL_FAQS, PHONE_HREF, PHONE_LABEL, PRIMARY_CTA } from '../data/site'

const EXTRA = [
  { title: 'Graphic Design', desc: 'Visually compelling, professional designs tailored to engage and inspire your audience.' },
  { title: 'Website Development', desc: 'Customised, user-friendly sites that enhance your online presence and drive engagement.' },
  { title: 'App Development', desc: 'Innovative applications that enhance customer engagement and drive business growth.' },
  { title: 'Cloud Services', desc: 'Scalable cloud solutions that enhance efficiency, security, and collaboration.' },
]

const PROCESS = [
  { n: '01', title: 'Discovery', desc: 'We analyse your business, goals, pain points and existing infrastructure.' },
  { n: '02', title: 'Strategy', desc: 'Craft a bespoke AI roadmap aligned with your objectives and budget.' },
  { n: '03', title: 'Build', desc: 'Our expert team designs, develops and rigorously tests your solution.' },
  { n: '04', title: 'Deploy', desc: 'Go live in phases, with training and support, so your team keeps working as normal.' },
  { n: '05', title: 'Optimise', desc: 'Continuous monitoring, refinement and support for lasting results.' },
]

const dash = { color: 'var(--violet)', flexShrink: 0, marginTop: '1px' }

export default function Services() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/aibridgescreen.webp" alt="" aria-hidden="true" fetchpriority="high"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.8) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 28%, rgba(26,47,80,0.5) 56%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>Our Services</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>AI SERVICES</span>{' '}
            <span style={{ display: 'block', color: 'var(--text)' }}>FOR UK SMALL</span>{' '}
            <span className="t-grad" style={{ display: 'block' }}>BUSINESSES.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '540px', marginBottom: '32px' }}>
            Automate admin, protect your data and train your team. Start with one workflow, keep your data private, and only build what earns its place.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px' }}>
            <Link to="/contact" className="btn btn-fill" data-conversion="cta-consultation-services-hero"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{CTA_NOTE}</span>
          </div>
        </div>
      </section>

      {/* ─── CORE SERVICES ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '20px' }}>What we do</div>
          <h2 className="h2" style={{ marginBottom: '48px' }}>Core AI services</h2>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {SERVICES.map(({ n, slug, title, tag, short, features, linkLabel }) => (
              <div key={n} className="svc-list-row" style={{ padding: '36px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="svc-list-row-num" style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.15em', paddingTop: '4px' }}>{n}</div>
                <div>
                  <div className="label" style={{ marginBottom: '12px', color: 'var(--violet)' }}>{tag}</div>
                  <Link to={`/services/${slug}`} style={{ textDecoration: 'none' }}>
                    <h3 className="h3" style={{ marginBottom: '12px', transition: 'color .2s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--violet)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = '' }}>{title}</h3>
                  </Link>
                  <p className="lead" style={{ fontSize: '0.9rem' }}>{short}</p>
                </div>
                <div className="svc-list-row-tags">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    {features.map((f) => (
                      <div key={f} style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span style={dash}>—</span>{f}
                      </div>
                    ))}
                  </div>
                  <Link to={`/services/${slug}`} className="btn btn-line" style={{ fontSize: '0.78rem', padding: '8px 16px' }}>
                    <span>{linkLabel}</span><ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '24px' }}>Our Approach</div>
          <h2 className="h1" style={{ marginBottom: '60px' }}>How We Deliver Results</h2>
          <div className="process-grid-5">
            {PROCESS.map(({ n, title, desc }) => (
              <div key={n} style={{ background: 'var(--bg-2)', padding: '36px 28px' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'rgba(14,165,233,0.15)', fontFamily: 'var(--mono)', marginBottom: '16px', letterSpacing: '-0.03em' }}>{n}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ADDITIONAL SERVICES ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '24px' }}>And More</div>
          <h2 className="h1" style={{ marginBottom: '20px' }}>Additional Capabilities</h2>
          <p className="lead" style={{ maxWidth: '620px', marginBottom: '48px' }}>Supporting work we take on alongside AI projects, so you can keep one team across the whole job.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)' }}>
            {EXTRA.map(({ title, desc }) => (
              <div key={title} style={{ background: 'var(--bg)', padding: '40px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, width: '2px', height: '36px', background: 'var(--violet)', marginTop: '4px' }} />
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '12%', transform: 'translate(-50%,-50%)', width: '700px', height: '520px', background: 'radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, transparent 68%)', pointerEvents: 'none' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="faq-feature">
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Before you enquire</div>
              <h2 className="h1" style={{ marginBottom: '28px' }}>Questions{' '}<br />we're asked{' '}<br /><span className="t-grad">most.</span></h2>
              <p className="lead" style={{ maxWidth: '380px' }}>Straight answers on cost, timescales and where your data goes.</p>
            </div>
            <Faq items={GENERAL_FAQS} />
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div className="grid-half">
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Get Started</div>
              <h2 className="h1" style={{ marginBottom: '28px' }}>Not sure where to start? Start with one workflow.</h2>
              <p className="lead" style={{ marginBottom: '32px' }}>
                Tell us what takes up your team's time. We'll tell you whether AI can help, and what a first project would involve.
              </p>
              <Link to="/contact" className="btn btn-fill" data-conversion="cta-consultation-services-final"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: '16px' }}>{CTA_NOTE}</p>
            </div>
            <div className="contact-detail-col" style={{ paddingLeft: '40px', borderLeft: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.1em', marginBottom: '8px' }}>PHONE</div>
              <a href={PHONE_HREF} data-conversion="click-phone" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', display: 'block', marginBottom: '28px' }}>{PHONE_LABEL}</a>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.1em', marginBottom: '8px' }}>EMAIL</div>
              <a href={EMAIL_HREF} data-conversion="click-email" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)', display: 'block' }}>{EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
