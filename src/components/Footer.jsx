import { Link } from 'react-router-dom'

const SERVICES = [
  { label: 'Workflow Automation',   to: '/services/workflow-automation' },
  { label: 'Digital Marketing',     to: '/services/digital-marketing' },
  { label: 'Cybersecurity',         to: '/services/cybersecurity' },
  { label: 'Data Analytics',        to: '/services/data-analytics' },
  { label: 'Custom Software',       to: '/services/custom-software' },
  { label: 'Technology Consulting', to: '/services/technology-consulting' },
  { label: 'Cloud Services',        to: '/services' },
  { label: 'AI Platform',           to: '/ai-platform' },
  { label: 'Training',              to: '/training' },
]
const COMPANY = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Training', to: '/training' },
  { label: 'AI Platform', to: '/ai-platform' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg)', position: 'relative', zIndex: 10 }}>
      {/* CTA band */}
      <div className="cta-band">
        <div className="cta-band-title">
          Ready to start<br />your AI journey?
        </div>
        <Link to="/contact" className="cta-band-link">
          Talk to us →
        </Link>
      </div>

      {/* Main grid */}
      <div className="footer-wrap">
        <div className="footer-grid">
          {/* Brand col */}
          <div>
            <img
              src={encodeURI('/Asset 2@4000x.png')}
              alt="AI Bridge Solutions"
              style={{ height: '52px', width: 'auto', objectFit: 'contain', display: 'block', marginBottom: '16px', filter: 'invert(1)' }}
            />
            <div className="footer-logo" style={{ marginBottom: '12px' }}>
              AI Bridge Solutions<span style={{ color: 'var(--violet)' }}>.</span>
            </div>
            <p className="footer-desc">
              Pioneering AI technologies for business success. UK-based. Globally delivered.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="tel:+447359969266" className="footer-link" style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem' }}>+44 7359 969266</a>
              <a href="mailto:support@aibridgesolutions.co.uk" className="footer-link" style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem' }}>support@aibridgesolutions.co.uk</a>
              <span className="footer-link" style={{ cursor: 'default' }}>Burton Latimer, Northamptonshire, UK</span>
            </div>
          </div>

          {/* Services col */}
          <div>
            <div className="footer-col-title">Services</div>
            {SERVICES.map(({ label, to }) => (
              <Link key={to} to={to} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Company col */}
          <div>
            <div className="footer-col-title">Company</div>
            {COMPANY.map(({ label, to }) => (
              <Link key={to} to={to} className="footer-link">{label}</Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} <span className="footer-bottom-accent">AI Bridge Solutions Ltd.</span> All rights reserved.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            <Link to="/privacy" className="footer-link" style={{ margin: 0 }}>Privacy Policy</Link>
            <Link to="/terms" className="footer-link" style={{ margin: 0 }}>Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
