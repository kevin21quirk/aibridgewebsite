import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Seo from './components/Seo'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Training from './pages/Training'
import AIPlatform from './pages/AIPlatform'
import Contact from './pages/Contact'
import WorkflowAutomation from './pages/services/WorkflowAutomation'
import DigitalMarketing from './pages/services/DigitalMarketing'
import Cybersecurity from './pages/services/Cybersecurity'
import DataAnalytics from './pages/services/DataAnalytics'
import CustomSoftware from './pages/services/CustomSoftware'
import TechnologyConsulting from './pages/services/TechnologyConsulting'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import PostQuantum from './pages/PostQuantum'
import NotFound from './pages/NotFound'
import CookieConsent from './components/CookieConsent'
import ErrorBoundary from './components/ErrorBoundary'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function RevealObserver() {
  const { pathname } = useLocation()
  useEffect(() => {
    const id = setTimeout(() => {
      const els = document.querySelectorAll('.reveal:not(.in)')
      const obs = new IntersectionObserver(
        (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } }),
        { threshold: 0.08 }
      )
      els.forEach(el => obs.observe(el))
      return () => obs.disconnect()
    }, 60)
    return () => clearTimeout(id)
  }, [pathname])
  return null
}

function ScrollProgress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setWidth(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-bar" style={{ width: `${width}%` }} />
}

const appFallback = (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#030611', color: '#fff', fontFamily: 'system-ui, sans-serif', padding: '24px', textAlign: 'center' }}>
    <h1 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>AI Bridge Solutions</h1>
    <p style={{ color: '#9aa4b2', maxWidth: '420px', marginBottom: '16px' }}>
      Something went wrong loading this page. Please refresh — or reach us directly:
    </p>
    <a href="mailto:support@aibridgesolutions.co.uk" style={{ color: '#00ffa3' }}>support@aibridgesolutions.co.uk</a>
  </div>
)

export default function App() {
  return (
    <ErrorBoundary fallback={appFallback}>
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <CustomCursor />
      <Seo />
      <ScrollProgress />
      <ScrollToTop />
      <RevealObserver />
      <Navbar />
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/training" element={<Training />} />
          <Route path="/ai-platform" element={<AIPlatform />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/workflow-automation" element={<WorkflowAutomation />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/cybersecurity" element={<Cybersecurity />} />
          <Route path="/services/data-analytics" element={<DataAnalytics />} />
          <Route path="/services/custom-software" element={<CustomSoftware />} />
          <Route path="/services/technology-consulting" element={<TechnologyConsulting />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/post-quantum-security" element={<PostQuantum />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </div>
    </ErrorBoundary>
  )
}
