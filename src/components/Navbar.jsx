import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { EMAIL, EMAIL_HREF, PHONE_HREF, PHONE_LABEL, PRIMARY_CTA } from '../data/site'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/training', label: 'Training' },
  { to: '/ai-platform', label: 'Platform' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="c nav-inner">
          <Link to="/" className="nav-logo">
            <img
              src={encodeURI('/Asset 2@4000x.png')}
              alt="AI Bridge Solutions"
              style={{ height: '40px', width: 'auto', objectFit: 'contain', display: 'block', flexShrink: 0, filter: 'invert(1)' }}
            />
            <span className="nav-logo-text">AI Bridge Solutions</span>
          </Link>

          <nav className="hidden lg:block">
            <ul className="nav-links">
              {NAV.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} end={to === '/'}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Link to="/contact" className="nav-cta hidden lg:inline-flex" data-conversion="cta-consultation-nav">{PRIMARY_CTA}</Link>
            <button
              onClick={() => setOpen(o => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'none', display: 'flex', padding: '4px' }}
              className="lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9980,
          background: 'rgba(7,10,18,0.97)',
          backdropFilter: 'blur(24px)',
          display: 'flex', flexDirection: 'column',
          padding: '100px var(--pad-x) 48px',
        }}>
          {[...NAV, { to: '/contact', label: PRIMARY_CTA }].map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              style={{ display: 'block', fontSize: 'clamp(1.8rem,6vw,3.5rem)', fontWeight: 800,
                letterSpacing: '-0.03em', color: 'rgba(224,224,233,0.35)', marginBottom: '10px',
                transition: 'color .2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#ffffff' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(224,224,233,0.35)' }}>
              {label}
            </Link>
          ))}
          <div style={{ marginTop: 'auto', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <a href={PHONE_HREF} data-conversion="click-phone" style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)' }}>{PHONE_LABEL}</a>
            <a href={EMAIL_HREF} data-conversion="click-email" style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)' }}>{EMAIL}</a>
          </div>
        </div>
      )}
    </>
  )
}
