import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../data/services'

export default function NotFound() {
  return (
    <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingTop: '140px', paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
      <div className="c">
        <div className="label" style={{ marginBottom: '28px' }}>Error 404</div>
        <h1 className="h1" style={{ marginBottom: '24px' }}>We can't find that page.</h1>
        <p className="lead" style={{ maxWidth: '560px', marginBottom: '36px' }}>
          The link may be out of date or the address mistyped. These pages are a good place to pick things back up.
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
          <Link to="/" className="btn btn-fill"><span>Go to the homepage</span><ArrowRight size={16} /></Link>
          <Link to="/services" className="btn btn-line"><span>See our AI services</span></Link>
          <Link to="/contact" className="btn btn-line"><span>Contact us</span></Link>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px' }}>
          {SERVICES.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="footer-link" style={{ margin: 0 }}>{s.title}</Link>
          ))}
        </div>
      </div>
    </section>
  )
}
