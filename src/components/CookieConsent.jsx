import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'abs_cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [analytics, setAnalytics] = useState(true)
  const [location, setLocation] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const existing = localStorage.getItem(STORAGE_KEY)
    if (!existing) setTimeout(() => setVisible(true), 1200)
  }, [])

  const persist = (choice) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choice))
    setSaved(true)
    setTimeout(() => setVisible(false), 1400)
  }

  const handleSave = () => persist({ essential: true, analytics, location })
  const handleAll  = () => { setAnalytics(true); setLocation(true);  persist({ essential: true, analytics: true,  location: true  }) }
  const handleBasic= () => { setAnalytics(false); setLocation(false); persist({ essential: true, analytics: false, location: false }) }

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed', bottom: '24px', left: '24px', zIndex: 9999,
      width: '340px', maxWidth: 'calc(100vw - 48px)',
      borderRadius: '16px',
      background: 'linear-gradient(145deg, rgba(60,50,130,0.97) 0%, rgba(45,38,110,0.98) 100%)',
      border: '1px solid rgba(139,92,246,0.4)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(99,102,241,0.15)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.1rem' }}>🍪</span>
          <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>AI Bridge Solutions</span>
        </div>
        <button
          onClick={() => setVisible(false)}
          style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'rgba(99,102,241,0.9)', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}
          aria-label="Close"
        >×</button>
      </div>

      {/* Notice box */}
      <div style={{ margin: '14px 14px 0', padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>Cookie & Privacy Notice</p>
        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, margin: 0 }}>
          We collect analytics data to improve your browsing experience and understand how visitors interact with our website.
          See our <Link to="/privacy" style={{ color: '#a5b4fc', textDecoration: 'underline' }} onClick={() => setVisible(false)}>Privacy Policy</Link> for details.
        </p>
      </div>

      {/* Options */}
      <div style={{ padding: '14px 14px 4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Essential — always on */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'not-allowed', opacity: 0.65 }}>
          <div style={{ width: '18px', height: '18px', borderRadius: '4px', background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Essential Cookies (Required)</span>
        </label>

        {/* Analytics */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <div
            onClick={() => setAnalytics(v => !v)}
            style={{ width: '18px', height: '18px', borderRadius: '4px', background: analytics ? '#3b82f6' : 'rgba(255,255,255,0.1)', border: `1px solid ${analytics ? '#3b82f6' : 'rgba(255,255,255,0.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer', transition: 'background .2s' }}
          >
            {analytics && <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Analytics & Tracking</span>
        </label>

        {/* Location */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <div
            onClick={() => setLocation(v => !v)}
            style={{ width: '18px', height: '18px', borderRadius: '4px', background: location ? '#3b82f6' : 'rgba(255,255,255,0.1)', border: `1px solid ${location ? '#3b82f6' : 'rgba(255,255,255,0.25)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer', transition: 'background .2s' }}
          >
            {location && <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#fff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Location Tracking</span>
        </label>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '8px', padding: '14px' }}>
        <button onClick={handleSave} style={{ flex: 1, padding: '10px 0', borderRadius: '8px', border: 'none', background: '#16a34a', color: '#fff', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Save</button>
        <button onClick={handleAll}  style={{ flex: 1, padding: '10px 0', borderRadius: '8px', border: 'none', background: '#06b6d4', color: '#fff', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>All</button>
        <button onClick={handleBasic}style={{ flex: 1, padding: '10px 0', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Basic</button>
      </div>

      {/* Success bar */}
      {saved && (
        <div style={{ background: 'rgba(22,163,74,0.2)', borderTop: '1px solid rgba(22,163,74,0.3)', padding: '8px 14px', fontSize: '0.72rem', color: '#86efac', fontWeight: 600, textAlign: 'center' }}>
          ✓ Preferences saved
        </div>
      )}
    </div>
  )
}
