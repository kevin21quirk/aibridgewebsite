import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Faq from './Faq'
import { SERVICES, serviceBySlug } from '../data/services'
import { CTA_NOTE } from '../data/site'

const silver = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)',
  backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.13)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 24px 64px rgba(0,0,0,0.6)',
}

// The written substance of each service page: who it is for, the questions buyers ask,
// where to go next. Shared so all six pages stay consistent.
export default function ServiceExtras({ slug, accent }) {
  const s = serviceBySlug(slug)
  const related = s.related.map(serviceBySlug)
  const kicker = { fontSize: '0.58rem', letterSpacing: '0.28em', textTransform: 'uppercase', fontFamily: 'var(--mono)', color: accent, marginBottom: '22px', opacity: 0.9 }

  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: '#05060D', paddingBottom: 'var(--section)' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: '10%', left: '-12%', width: '720px', height: '720px', borderRadius: '50%', background: `radial-gradient(circle, ${accent}1f 0%, transparent 65%)`, pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', bottom: '-18%', right: '-10%', width: '620px', height: '620px', borderRadius: '50%', background: `radial-gradient(circle, ${accent}14 0%, transparent 65%)`, pointerEvents: 'none' }} />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="svc-extras-grid">
          <div style={{ ...silver, borderRadius: '12px', padding: '48px 40px', position: 'relative', overflow: 'hidden' }}>
            <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${accent}, transparent)` }} />
            <div style={kicker}>Who it is for</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '24px' }}>
              {s.title} for UK small and medium businesses
            </h2>
            <div style={{ width: '36px', height: '1px', background: accent, marginBottom: '26px', opacity: 0.6 }} />
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.66)', lineHeight: 1.85, margin: '0 0 32px' }}>{s.intro}</p>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0, borderLeft: `2px solid ${accent}`, paddingLeft: '14px' }}>{CTA_NOTE}</p>
          </div>

          <div>
            <div style={kicker}>Common questions</div>
            <h2 style={{ fontSize: 'clamp(1.5rem,2.5vw,2.1rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: '26px' }}>
              What businesses ask us about {s.title.toLowerCase()}
            </h2>
            <Faq items={s.faqs} accent={accent} />
          </div>
        </div>

        <div style={{ ...kicker, color: 'rgba(255,255,255,0.28)', marginTop: '72px' }}>Related services</div>
        <div className="svc-related-grid">
          {[...related, { slug: '', title: `All ${SERVICES.length} AI services`, tag: 'Overview' }].map((r) => (
            <Link key={r.title} to={r.slug ? `/services/${r.slug}` : '/services'} className="svc-related" style={{ ...silver, '--acc': accent }}>
              <span style={{ fontSize: '0.56rem', fontFamily: 'var(--mono)', letterSpacing: '0.18em', textTransform: 'uppercase', color: accent, opacity: 0.8 }}>{r.tag}</span>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', lineHeight: 1.25 }}>{r.title}</span>
              <span className="svc-related-arrow"><ArrowRight size={13} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
