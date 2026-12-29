import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Sphere3D from '../components/Sphere3D'
import ErrorBoundary from '../components/ErrorBoundary'
import PqcSection from '../components/PqcSection'
import AutomationPipelineVisual from '../components/AutomationPipelineVisual'
import { SERVICES } from '../data/services'
import { CTA_NOTE, PHONE_HREF, PHONE_LABEL, PRIMARY_CTA } from '../data/site'

/* ── MANIFESTO CANVAS — horizontal data streams ── */
function ManifestoCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const RAIL_COUNT = 10
    const COLORS = ['rgba(0,255,163', 'rgba(14,165,233', 'rgba(123,92,255']
    const rails = Array.from({ length: RAIL_COUNT }, (_, i) => ({
      y: (i + 0.5) / RAIL_COUNT,
      dots: Array.from({ length: Math.floor(Math.random() * 5) + 4 }, () => ({
        x: Math.random(),
        speed: (Math.random() * 0.0006 + 0.0002) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 1.8 + 0.8,
        bright: Math.random() * 0.45 + 0.25,
        col: COLORS[Math.floor(Math.random() * COLORS.length)],
      })),
    }))
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      rails.forEach(rail => {
        const y = rail.y * H
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y)
        ctx.strokeStyle = 'rgba(255,255,255,0.025)'; ctx.lineWidth = 1; ctx.stroke()
        rail.dots.forEach(d => {
          d.x = ((d.x + d.speed) % 1 + 1) % 1
          const grd = ctx.createRadialGradient(d.x * W, y, 0, d.x * W, y, d.size * 10)
          grd.addColorStop(0, `${d.col},${d.bright * 0.6})`)
          grd.addColorStop(1, `${d.col},0)`)
          ctx.beginPath(); ctx.arc(d.x * W, y, d.size * 9, 0, Math.PI * 2)
          ctx.fillStyle = grd; ctx.fill()
          ctx.beginPath(); ctx.arc(d.x * W, y, d.size, 0, Math.PI * 2)
          ctx.fillStyle = `${d.col},${d.bright})`; ctx.fill()
        })
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
}

/* ── SERVICES DATA ── */
const SVCS = SERVICES.map(({ n, slug, title, tag, short }) => ({ n, slug, title, tag, desc: short }))

/* ── OUTCOMES — what a visitor gets, stated before anything else ── */
const OUTCOMES = [
  { n: '01', label: 'Automate', col: 'rgba(0,255,163',  dur: '7s',   del: '0s',   title: 'Automate repetitive admin', text: 'Invoices, data entry, onboarding and reporting handled by AI workflows, with human approval wherever a decision needs judgement.', to: '/services/workflow-automation', link: 'See how workflow automation works' },
  { n: '02', label: 'Protect',  col: 'rgba(14,165,233', dur: '8s',   del: '0.8s', title: 'Protect your data', text: 'Private AI deployments in UK/EU cloud regions and proportionate cybersecurity, so adopting AI never means losing control of your information.', to: '/services/cybersecurity', link: 'See security options' },
  { n: '03', label: 'Train',    col: 'rgba(123,92,255', dur: '6.5s', del: '0.4s', title: 'Train your team', text: 'Hands-on AI training that gets your people confidently using AI tools in their day-to-day work.', to: '/training', link: 'See AI training' },
]

const MQ_WORDS = ['Workflow Automation','Digital Marketing','Cybersecurity','Data Analytics','Custom Software','Technology Consulting','Cloud Services','AI Platform','Training Academy']

/* ── TERMINAL LINES ── */
const TERM = [
  { type:'p', text:'> Connecting to AI Bridge Platform...' },
  { type:'ok', text:'✓ Secure connection established' },
  { type:'p', text:'> Loading AI model registry...' },
  { type:'ok', text:'✓ 500+ models available' },
  { type:'p', text:'> Initialising workflow engine...' },
  { type:'ok', text:'✓ Automation pipelines ready' },
  { type:'p', text:'> Running threat scan...' },
  { type:'ok', text:'✓ All systems secure' },
  { type:'info', text:'→ Platform ready. Welcome.' },
]

/* ── REVEAL HOOK ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })
}


export default function Home() {
  const heroEl = useRef(null)
  const starRef = useRef(null)
  const [termLine, setTermLine] = useState(0)
  const [activeSvc, setActiveSvc] = useState(null)
  useReveal()

  /* Spotlight mouse follow */
  useEffect(() => {
    const sec = heroEl.current
    if (!sec) return
    const fn = (e) => {
      const r = sec.getBoundingClientRect()
      sec.style.setProperty('--mx', `${e.clientX - r.left}px`)
      sec.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    sec.addEventListener('mousemove', fn)
    return () => sec.removeEventListener('mousemove', fn)
  }, [])

  /* Star field */
  useEffect(() => {
    const canvas = starRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    const stars = Array.from({ length: 320 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.1 + 0.15,
      o: Math.random() * 0.55 + 0.15,
      sp: Math.random() * 0.7 + 0.15,
      ph: Math.random() * Math.PI * 2,
    }))
    let frame; let t = 0
    const draw = () => {
      const w = canvas.width; const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      t += 0.007
      stars.forEach(s => {
        const op = s.o * (0.45 + 0.55 * Math.sin(t * s.sp + s.ph))
        ctx.beginPath()
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${op})`
        ctx.fill()
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [])

  /* Terminal typewriter */
  useEffect(() => {
    if (termLine >= TERM.length) return
    const t = setTimeout(() => setTermLine(l => l + 1), 600)
    return () => clearTimeout(t)
  }, [termLine])

  /* Marquee duplicate helper */
  const mq = [...MQ_WORDS, ...MQ_WORDS, ...MQ_WORDS, ...MQ_WORDS]

  return (
    <>
      {/* ══════════════════════════════════════
          §1  HERO
      ══════════════════════════════════════ */}
      <section
        ref={heroEl}
        className="spotlight-bg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 68% 50%, #0d1b4a 0%, #060e2a 40%, #030611 75%, #010208 100%)',
        }}
      >
        {/* Star field canvas */}
        <canvas ref={starRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:0, pointerEvents:'none' }} />

        {/* Nebula glow */}
        <div style={{ position:'absolute', inset:0, zIndex:0, pointerEvents:'none', background:'radial-gradient(ellipse at 70% 48%, rgba(30,80,220,0.38) 0%, rgba(14,100,200,0.18) 35%, rgba(14,165,233,0.06) 55%, transparent 70%)' }} />
        {/* Secondary nebula tint */}
        <div style={{ position:'absolute', inset:0, zIndex:0, pointerEvents:'none', background:'radial-gradient(ellipse at 60% 70%, rgba(80,20,180,0.12) 0%, transparent 50%)' }} />

        {/* Sphere — fills the FULL hero section (iLab style) */}
        <div style={{ position:'absolute', inset:0, zIndex:2, pointerEvents:'none' }}>
          <ErrorBoundary><Sphere3D /></ErrorBoundary>
        </div>

        {/* Left gradient — strong coverage so headline text is always readable */}
        <div className="hero-grad" style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'linear-gradient(90deg, var(--bg) 42%, rgba(7,10,18,0.82) 62%, rgba(7,10,18,0.3) 80%, transparent 100%)',
        }} />

        {/* Hero content — left column, above sphere + gradient */}
        <div className="c hero-pt" style={{ position:'relative', zIndex:3, paddingTop:'160px', paddingBottom:'60px', width:'100%' }}>

          <div style={{ maxWidth:'720px' }}>
            <div className="label reveal" style={{ marginBottom:'28px' }}>
              We build AI that works · UK based
            </div>

            <h1 className="disp reveal" style={{ color:'var(--text)', marginBottom:'32px', fontSize:'clamp(2.2rem, 6.4vw, 6.6rem)', lineHeight:0.92 }}>
              <span className="t-outline" style={{ display:'block' }}>AI AUTOMATION</span>{' '}
              <span style={{ display:'block', color:'var(--text)' }}>FOR UK SMALL</span>{' '}
              <span className="t-grad" style={{ display:'block' }}>BUSINESSES.</span>
            </h1>

            <p className="lead reveal" style={{ maxWidth:'500px', marginBottom:'32px' }}>
              Automate the repetitive work and keep your people on what matters. Practical AI automation, consulting and training for UK small and medium businesses.
            </p>

            <div className="reveal" style={{ display:'flex', gap:'22px', flexWrap:'wrap', alignItems:'center' }}>
              <Link to="/contact" className="btn btn-fill" data-conversion="cta-consultation-hero">
                <span>{PRIMARY_CTA}</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--text-dim)', display:'inline-flex', alignItems:'center', gap:'6px', borderBottom:'1px solid var(--border)', paddingBottom:'2px' }}>
                See our AI services <ArrowRight size={13} />
              </Link>
            </div>
            <p className="reveal" style={{ fontSize:'0.8rem', color:'var(--text-dimmer)', marginTop:'16px', maxWidth:'500px' }}>
              Free initial conversation. {CTA_NOTE}
            </p>
          </div>

          {/* Bottom strip */}
          <div className="hero-stats" style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', marginTop:'80px', paddingTop:'24px', borderTop:'1px solid var(--border)', flexWrap:'wrap', gap:'16px' }}>
            <div style={{ display:'flex', gap:'40px', flexWrap:'wrap' }}>
              {[['Free','Initial conversation'],['UK','Based team'],['Private','AI deployments'],['Human','Approval built in']].map(([v,l]) => (
                <div key={l}>
                  <div style={{ fontSize:'1.4rem', fontWeight:900, letterSpacing:'-0.04em', color:'var(--text)', lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:'0.65rem', fontWeight:600, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--text-dimmer)', marginTop:'4px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §1b  OUTCOMES — directly below the hero
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1, overflow:'hidden', background:'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 45%, var(--bg-2) 60%, var(--bg) 100%)' }}>
        {/* Ambient glows + scan line, matching the manifesto section */}
        <div style={{ position:'absolute', top:'42%', left:'18%', transform:'translate(-50%,-50%)', width:'720px', height:'460px', background:'radial-gradient(ellipse, rgba(0,255,163,0.07) 0%, rgba(14,165,233,0.04) 40%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'60%', right:'-10%', width:'680px', height:'460px', background:'radial-gradient(ellipse, rgba(123,92,255,0.09) 0%, transparent 68%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'34%', left:0, width:'38%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(0,255,163,0.7), rgba(14,165,233,0.4), transparent)', animation:'scanH 8s ease-in-out infinite', pointerEvents:'none' }} />

        <div className="c" style={{ position:'relative', zIndex:1 }}>
          <div className="reveal" style={{ marginBottom:'56px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'24px' }}>
              <div style={{ width:'28px', height:'1px', background:'var(--mint)', boxShadow:'0 0 6px rgba(0,255,163,0.8)' }} />
              <span style={{ fontSize:'0.56rem', fontFamily:'var(--mono)', letterSpacing:'0.32em', textTransform:'uppercase', color:'var(--mint)' }}>What you get</span>
            </div>
            <h2 className="h1" style={{ color:'var(--text)' }}>
              Three ways we help{' '}<br /><span className="t-grad">UK small businesses.</span>
            </h2>
          </div>

          <div className="outcome-grid">
            {OUTCOMES.map(({ n, label, col, dur, del, title, text, to, link }) => (
              <Link key={n} to={to} className="outcome-card reveal"
                style={{ '--oc': `${col},1)`, background:`linear-gradient(145deg, ${col},0.13) 0%, ${col},0.03) 55%, rgba(8,12,26,0.35) 100%)`, border:`1px solid ${col},0.26)`, boxShadow:`0 22px 60px ${col},0.11), inset 0 1px 0 rgba(255,255,255,0.08)`, animation:`floatCard ${dur} ease-in-out ${del} infinite` }}>
                <span aria-hidden="true" className="outcome-ghost" style={{ WebkitTextStroke:`1.5px ${col},0.22)` }}>{n}</span>
                <div style={{ display:'flex', alignItems:'center', gap:'9px', marginBottom:'26px' }}>
                  <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:`${col},1)`, boxShadow:`0 0 10px ${col},0.9)`, animation:'pulseGlow 2s ease-in-out infinite', animationDelay: del }} />
                  <span style={{ fontSize:'0.62rem', fontWeight:700, fontFamily:'var(--mono)', color:'#fff', letterSpacing:'0.2em', textTransform:'uppercase' }}>{label}</span>
                </div>
                <h3 style={{ fontSize:'clamp(1.35rem,2vw,1.8rem)', fontWeight:800, letterSpacing:'-0.025em', lineHeight:1.1, color:'var(--text)', marginBottom:'14px' }}>{title}</h3>
                <p style={{ fontSize:'0.92rem', color:'rgba(236,236,244,0.68)', lineHeight:1.7, margin:'0 0 28px', flex:1 }}>{text}</p>
                <span className="outcome-link" style={{ color:`${col},1)` }}>
                  {link}
                  <span className="outcome-arrow" style={{ border:`1px solid ${col},0.5)` }}><ArrowRight size={13} /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §2  MARQUEE
      ══════════════════════════════════════ */}
      <div className="rule" />
      <div className="mq-outer" style={{ padding:'18px 0', position:'relative', zIndex:1 }}>
        <div className="mq-inner">
          {mq.map((w,i) => (
            <span key={i} className="mq-word">{w}<span className="mq-sep"> ✦ </span></span>
          ))}
        </div>
      </div>
      <div className="rule" />

      {/* ══════════════════════════════════════
          §4  SERVICES ACCORDION
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1 }}>
        <div className="c">
          <div className="reveal" style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:'48px', gap:'24px', flexWrap:'wrap' }}>
            <div>
              <div className="label" style={{ marginBottom:'16px' }}>What We Do</div>
              <h2 className="h1" style={{ color:'var(--text)' }}>
                Services that{' '}<br /><span className="t-grad">scale with you.</span>
              </h2>
            </div>
            <Link to="/services" className="btn btn-line" style={{ flexShrink:0 }}>View all AI services</Link>
          </div>

          {/* ── ROLODEX BARREL ── */}
          <div
            className="reveal"
            style={{ borderTop:'1px solid var(--border)', perspective:'900px', perspectiveOrigin:'50% 40%' }}
            onMouseLeave={() => setActiveSvc(null)}
          >
            {SVCS.map(({ n, slug, title, tag, desc }, idx) => {
              const dist    = activeSvc !== null ? idx - activeSvc : 0
              const isActive = activeSvc === idx
              const rotX     = activeSvc !== null ? dist * -11 : 0
              const opacity  = activeSvc !== null ? Math.max(0.3, 1 - Math.abs(dist) * 0.18) : 1
              const scale    = activeSvc !== null && !isActive ? Math.max(0.93, 1 - Math.abs(dist) * 0.022) : 1
              return (
                <Link
                  to={`/services/${slug}`}
                  key={n}
                  onMouseEnter={() => setActiveSvc(idx)}
                  className="home-svc-row"
                  style={{
                    display:'grid', gridTemplateColumns:'64px 1fr 44px', alignItems:'center',
                    padding:'22px 0', textDecoration:'none', color:'inherit', cursor:'none',
                    borderBottom:`1px solid ${isActive ? 'rgba(14,165,233,0.28)' : 'var(--border)'}`,
                    position:'relative', overflow:'hidden',
                    transform:`rotateX(${rotX}deg) scale(${scale})`,
                    opacity,
                    transformOrigin:'50% 50%',
                    transition:'transform 0.42s cubic-bezier(0.16,1,0.3,1), opacity 0.32s ease, border-color 0.25s',
                    background: isActive ? 'linear-gradient(90deg, rgba(14,165,233,0.06), transparent 70%)' : 'transparent',
                  }}
                >
                  {/* left accent bar */}
                  <div style={{ position:'absolute', left:0, top:0, bottom:0, width:'2px', background:'linear-gradient(to bottom,var(--mint),var(--violet))', borderRadius:'0 2px 2px 0', transform:`scaleY(${isActive ? 1 : 0})`, transformOrigin:'bottom', transition:'transform 0.38s var(--ease)' }} />
                  {/* number */}
                  <span style={{ fontSize:'0.65rem', fontWeight:700, fontFamily:'var(--mono)', letterSpacing:'0.15em', color: isActive ? 'var(--text-dim)' : 'var(--text-dimmer)', position:'relative', zIndex:1 }}>{n}</span>
                  {/* body */}
                  <div style={{ position:'relative', zIndex:1 }}>
                    <div style={{ display:'flex', alignItems:'baseline', gap:'12px', flexWrap:'wrap' }}>
                      <span style={{ fontSize:'clamp(1.3rem,3vw,2.5rem)', fontWeight:800, letterSpacing:'-0.025em', lineHeight:1, display:'inline-block', color: isActive ? 'var(--text)' : 'var(--text-dim)', transform: isActive ? 'translateX(10px)' : 'translateX(0)', transition:'color .3s, transform .35s var(--ease)' }}>{title}</span>
                      <span style={{ fontSize:'0.62rem', fontFamily:'var(--mono)', letterSpacing:'0.12em', marginLeft:'14px', color: isActive ? 'rgba(14,165,233,0.85)' : 'transparent', transition:'color .3s' }}>[{tag}]</span>
                    </div>
                    <div style={{ fontSize:'0.78rem', color:'var(--text-dimmer)', lineHeight:1.65, maxHeight: isActive ? '56px' : 0, opacity: isActive ? 1 : 0, overflow:'hidden', marginTop: isActive ? '7px' : 0, transition:'max-height .4s var(--ease), opacity .3s, margin .3s' }}>{desc}</div>
                  </div>
                  {/* arrow */}
                  <div style={{ width:'40px', height:'40px', border:`1px solid ${isActive ? 'var(--violet)' : 'var(--border)'}`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color: isActive ? '#fff' : 'var(--text-dim)', background: isActive ? 'var(--violet)' : 'transparent', flexShrink:0, marginLeft:'auto', position:'relative', zIndex:1, transition:'all .3s var(--ease)' }}>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §4b  HOW AN AUTOMATION WORKS — isometric workflow animation
      ══════════════════════════════════════ */}
      <section style={{ position:'relative', zIndex:1, overflow:'hidden', padding:'var(--section) 0', background:'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 45%, var(--bg-2) 60%, var(--bg) 100%)', borderTop:'1px solid var(--border)' }}>
        {/* Ambient glows + scan line, matching the site's animated sections */}
        <div style={{ position:'absolute', top:'30%', left:'12%', width:'700px', height:'480px', background:'radial-gradient(ellipse, rgba(0,255,163,0.06) 0%, rgba(14,165,233,0.04) 40%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'8%', right:'-8%', width:'640px', height:'440px', background:'radial-gradient(ellipse, rgba(123,92,255,0.08) 0%, transparent 68%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'22%', left:0, width:'38%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(0,255,163,0.7), rgba(14,165,233,0.4), transparent)', animation:'scanH 8s ease-in-out infinite 1.2s', pointerEvents:'none' }} />

        <div className="c" style={{ position:'relative', zIndex:1 }}>
          <div className="reveal" style={{ marginBottom:'20px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
              <div style={{ width:'28px', height:'1px', background:'var(--mint)', boxShadow:'0 0 6px rgba(0,255,163,0.8)' }} />
              <span style={{ fontSize:'0.56rem', fontFamily:'var(--mono)', letterSpacing:'0.32em', textTransform:'uppercase', color:'var(--mint)' }}>Workflow Automation</span>
            </div>
          </div>
          <h2 className="h1 reveal" style={{ color:'var(--text)', marginBottom:'16px' }}>
            Watch one job <span className="t-grad">do itself.</span>
          </h2>
          <p className="lead reveal" style={{ maxWidth:'680px', marginBottom:'36px' }}>
            This is what AI automation actually looks like for a small business. A customer enquiry arrives; the AI reads it, researches it, decides what to do and drafts the response — then stops. Nothing is sent until a person approves it, and every step is recorded.
          </p>
          <div className="reveal">
            <AutomationPipelineVisual downloadHref="/demos/how-an-automation-works.mp4" />
          </div>
          <div className="reveal" style={{ display:'flex', gap:'22px', flexWrap:'wrap', alignItems:'center', marginTop:'36px' }}>
            <Link to="/services/workflow-automation" className="btn btn-fill" data-conversion="cta-pipeline-automation"><span>Explore workflow automation</span><ArrowRight size={16} /></Link>
            <Link to="/ai-platform" style={{ fontSize:'0.85rem', fontWeight:600, color:'var(--text-dim)', display:'inline-flex', alignItems:'center', gap:'6px', borderBottom:'1px solid var(--border)', paddingBottom:'2px' }}>
              See the platform behind it <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §5  PLATFORM + TERMINAL
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1, background:'var(--bg-2)' }}>
        {/* Top accent line */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,var(--violet),transparent)', opacity:0.4 }} />

        <div className="c">
          <div className="grid-half">
            <div className="reveal">
              <div className="label" style={{ marginBottom:'20px' }}>AI Platform</div>
              <h2 className="h1" style={{ color:'var(--text)', marginBottom:'24px' }}>
                All your AI.{' '}<br /><span className="t-grad">One place.</span>
              </h2>
              <p className="lead" style={{ marginBottom:'36px' }}>
                AI Bridge Operations is a platform of AI agents that carry out real operational work — research, documents, emails, follow-ups — inside rules you set, with human approvals where you want them and a complete audit trail of everything they do.
              </p>
              <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
                <Link to="/ai-platform" className="btn btn-line"><span>See the AI platform in action</span><ArrowRight size={14} /></Link>
                <Link to="/training" className="btn btn-line"><span>See AI training</span></Link>
              </div>
            </div>

            {/* Platform visual */}
            <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              <div style={{ position:'relative', borderRadius:'14px', overflow:'hidden', boxShadow:'0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(123,92,255,0.18)' }}>
                <img src="/aibridgelaptop.webp" loading="lazy" alt="The AI Bridge Operations platform running on a laptop"
                  style={{ width:'100%', height:'240px', objectFit:'cover', display:'block', filter:'brightness(0.8) saturate(0.9)' }} />
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(7,10,18,0.9) 0%, rgba(7,10,18,0.2) 60%, transparent 100%)' }} />
                <div style={{ position:'absolute', bottom:'18px', left:'20px', right:'20px', display:'flex', alignItems:'center', gap:'10px' }}>
                  <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#00FFA3', boxShadow:'0 0 8px rgba(0,255,163,0.7)', flexShrink:0 }} />
                  <span style={{ fontSize:'0.7rem', fontFamily:'var(--mono)', color:'rgba(255,255,255,0.55)', letterSpacing:'0.08em' }}>Platform live · 500+ models available</span>
                </div>
              </div>
              {/* Terminal */}
              <div className="term">
                <div className="term-bar">
                  <div className="t-d r" /><div className="t-d y" /><div className="t-d g" />
                  <span style={{ marginLeft:'12px', fontSize:'0.7rem', color:'var(--text-dimmer)', fontFamily:'var(--mono)' }}>
                    aibridgesolutions.co.uk — platform
                  </span>
                </div>
                <div className="term-body">
                  {TERM.slice(0, termLine).map((line, i) => (
                    <div key={i} className={`t-${line.type}`}>{line.text}</div>
                  ))}
                  {termLine < TERM.length && <span className="t-cur" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,var(--violet),transparent)', opacity:0.4 }} />
      </section>

      {/* ══════════════════════════════════════
          §3  MANIFESTO — animated
      ══════════════════════════════════════ */}
      <section style={{ position:'relative', zIndex:1, overflow:'hidden', padding:'var(--section) 0', background:'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 40%, var(--bg-2) 60%, var(--bg) 100%)' }}>
        <ManifestoCanvas />

        {/* Horizontal scan line */}
        <div style={{ position:'absolute', top:'48%', left:0, width:'38%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(0,255,163,0.7), rgba(14,165,233,0.4), transparent)', animation:'scanH 7s ease-in-out infinite', pointerEvents:'none', zIndex:2 }} />
        <div style={{ position:'absolute', top:'48%', left:0, width:'38%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(0,255,163,0.7), rgba(14,165,233,0.4), transparent)', animation:'scanH 7s ease-in-out infinite 3.5s', pointerEvents:'none', zIndex:2 }} />

        {/* Ambient radial glow behind headline */}
        <div style={{ position:'absolute', top:'50%', left:'30%', transform:'translate(-50%,-50%)', width:'800px', height:'500px', background:'radial-gradient(ellipse, rgba(0,255,163,0.06) 0%, rgba(14,165,233,0.04) 35%, transparent 70%)', pointerEvents:'none', zIndex:1 }} />

        <div className="c" style={{ position:'relative', zIndex:3 }}>
          <div className="manifesto-grid">

            {/* ── LEFT: dramatic text ── */}
            <div>
              {/* Label */}
              <div className="reveal" style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'44px' }}>
                <div style={{ width:'28px', height:'1px', background:'var(--mint)', boxShadow:'0 0 6px rgba(0,255,163,0.8)' }} />
                <span style={{ fontSize:'0.56rem', fontFamily:'var(--mono)', letterSpacing:'0.32em', textTransform:'uppercase', color:'var(--mint)' }}>Our Manifesto</span>
              </div>

              {/* Line 1 — understated */}
              <div style={{ overflow:'hidden', marginBottom:'6px' }}>
                <p className="reveal" style={{ fontSize:'clamp(1.5rem,3.2vw,2.9rem)', fontWeight:800, letterSpacing:'-0.03em', lineHeight:1.05, color:'rgba(236,236,244,0.55)', transitionDelay:'0.1s', margin:0 }}>
                  We don't just consult on AI.
                </p>
              </div>

              {/* Line 2 — BIG gradient hero line */}
              <div style={{ overflow:'hidden', marginBottom:'6px' }}>
                <p className="reveal" style={{ fontSize:'clamp(2.8rem,5.8vw,5.6rem)', fontWeight:900, letterSpacing:'-0.04em', lineHeight:0.95, background:'linear-gradient(130deg,#0EA5E9 0%,#E0F4FF 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', transitionDelay:'0.2s', margin:0 }}>
                  We build it.
                </p>
              </div>

              {/* Line 3 */}
              <div style={{ overflow:'hidden', marginBottom:'6px' }}>
                <p className="reveal" style={{ fontSize:'clamp(1.5rem,3.2vw,2.9rem)', fontWeight:800, letterSpacing:'-0.03em', lineHeight:1.05, color:'var(--text)', transitionDelay:'0.3s', margin:0 }}>
                  We deploy it.
                </p>
              </div>

              {/* Line 4 — outline */}
              <div style={{ overflow:'hidden', marginBottom:'52px' }}>
                <p className="reveal" style={{ fontSize:'clamp(1.5rem,3.2vw,2.9rem)', fontWeight:800, letterSpacing:'-0.03em', lineHeight:1.05, transitionDelay:'0.4s', margin:0 }}>
                  We make it{' '}
                  <span style={{ WebkitTextStroke:'1.8px rgba(255,255,255,0.45)', color:'transparent' }}>work for you.</span>
                </p>
              </div>

              {/* Divider + link */}
              <div className="reveal" style={{ display:'flex', alignItems:'center', gap:'24px', transitionDelay:'0.52s' }}>
                <div style={{ flex:1, height:'1px', background:'linear-gradient(90deg, rgba(0,255,163,0.4), transparent)' }} />
                <Link to="/about" style={{ fontSize:'0.78rem', fontWeight:700, letterSpacing:'0.06em', color:'var(--text-dim)', display:'flex', alignItems:'center', gap:'7px', flexShrink:0, transition:'color .2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.color='var(--mint)'}} onMouseLeave={e=>{e.currentTarget.style.color='var(--text-dim)'}}>
                  Our story <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* ── RIGHT: floating capability cards ── */}
            <div className="manifesto-cards" style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
              {[
                { label:'Build',    desc:'We architect and develop production-ready AI solutions from the ground up.',  col:'rgba(0,255,163',    dur:'6s',   del:'0s'   },
                { label:'Deploy',   desc:'Seamless AI integration into your existing infrastructure and workflows.',     col:'rgba(14,165,233',   dur:'7s',   del:'1.2s' },
                { label:'Optimise', desc:'Continuous refinement, real-time monitoring and scaling support.',             col:'rgba(123,92,255',   dur:'5.5s', del:'0.6s' },
              ].map(({ label, desc, col, dur, del }) => (
                <div key={label} className="reveal"
                  style={{ padding:'20px 18px', borderRadius:'12px', background:`linear-gradient(135deg,${col},0.1) 0%,${col},0.03) 100%)`, border:`1px solid ${col},0.22)`, boxShadow:`0 12px 32px ${col},0.1)`, animation:`floatCard ${dur} ease-in-out ${del} infinite`, animationDelay: del }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                    <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:`${col},1)`, boxShadow:`0 0 8px ${col},0.9)`, animation:`pulseGlow 2s ease-in-out infinite`, animationDelay: del }} />
                    <span style={{ fontSize:'0.68rem', fontWeight:700, color:'#fff', letterSpacing:'0.12em', textTransform:'uppercase' }}>{label}</span>
                  </div>
                  <p style={{ fontSize:'0.74rem', color:'rgba(236,236,244,0.5)', lineHeight:1.65, margin:0 }}>{desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §3b IMAGE STRIP
      ══════════════════════════════════════ */}
      <div className="img-strip">
        <div className="img-strip-left" style={{ position:'relative', overflow:'hidden' }}>
          <img src="/visualairoom.webp" loading="lazy" alt="" aria-hidden="true"
            style={{ width:'100%', height:'100%', objectFit:'cover', filter:'brightness(0.65) saturate(0.7)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, transparent 50%, var(--bg) 100%)' }} />
          <div style={{ position:'absolute', bottom:'28px', left:'32px' }}>
            <p style={{ fontSize:'0.58rem', fontFamily:'var(--mono)', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', margin:0 }}>AI Bridge</p>
            <p style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', margin:'4px 0 0' }}>Intelligent Spaces</p>
          </div>
        </div>
        <div className="img-strip-right" style={{ position:'relative', overflow:'hidden' }}>
          <img src="/aibridgechip.webp" loading="lazy" alt="" aria-hidden="true"
            style={{ width:'100%', height:'100%', objectFit:'cover', filter:'brightness(0.65) saturate(0.7)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to left, transparent 50%, var(--bg) 100%)' }} />
          <div style={{ position:'absolute', bottom:'28px', right:'32px', textAlign:'right' }}>
            <p style={{ fontSize:'0.58rem', fontFamily:'var(--mono)', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', margin:0 }}>Technology</p>
            <p style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', margin:'4px 0 0' }}>Built for Scale</p>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          §5b  POST-QUANTUM SECURITY — the full animated section; the guide has its own page too
      ══════════════════════════════════════ */}
      <ErrorBoundary><PqcSection /></ErrorBoundary>

      {/* Quantum-readiness offer — conversion ribbon directly after the animated section */}
      <section style={{ position:'relative', zIndex:1, overflow:'hidden', padding:'64px 0', background:'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 55%, var(--bg) 100%)' }}>
        <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:'820px', height:'320px', background:'radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, rgba(123,92,255,0.05) 45%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'50%', left:0, width:'38%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(14,165,233,0.7), rgba(123,92,255,0.4), transparent)', animation:'scanH 7s ease-in-out infinite 2s', pointerEvents:'none' }} />
        <div className="c" style={{ position:'relative', zIndex:1 }}>
          <div className="reveal" style={{ borderRadius:'18px', padding:'40px 42px', background:'linear-gradient(135deg, rgba(14,165,233,0.10) 0%, rgba(8,12,26,0.45) 60%)', border:'1px solid rgba(14,165,233,0.28)', boxShadow:'0 28px 70px rgba(0,0,0,0.45), 0 0 60px rgba(14,165,233,0.10), inset 0 1px 0 rgba(255,255,255,0.08)', backdropFilter:'blur(14px)', WebkitBackdropFilter:'blur(14px)', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'32px', flexWrap:'wrap' }}>
            <div style={{ maxWidth:'560px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'14px' }}>
                <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#0EA5E9', boxShadow:'0 0 10px rgba(14,165,233,0.9)', animation:'pulseGlow 2s ease-in-out infinite' }} />
                <span style={{ fontSize:'0.6rem', fontWeight:700, fontFamily:'var(--mono)', letterSpacing:'0.22em', textTransform:'uppercase', color:'#7dd3fc' }}>Quantum-readiness check</span>
              </div>
              <h3 style={{ fontSize:'clamp(1.4rem,2.6vw,2.1rem)', fontWeight:800, letterSpacing:'-0.03em', lineHeight:1.1, color:'var(--text)', margin:'0 0 12px' }}>
                Is your encryption <span className="t-grad">quantum-ready?</span>
              </h3>
              <p style={{ fontSize:'0.92rem', color:'var(--text-dim)', lineHeight:1.7, margin:0 }}>
                We map which of your systems rely on vulnerable encryption and give you a plain-English plan aligned to the NCSC migration milestones — 2028 for discovery, 2031 for priority migration, 2035 for completion.
              </p>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'12px', flexShrink:0 }}>
              <Link to="/contact" className="btn btn-fill" data-conversion="cta-quantum-check"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
              <Link to="/post-quantum-security" style={{ fontSize:'0.82rem', fontWeight:600, color:'var(--text-dim)', display:'inline-flex', alignItems:'center', gap:'6px', justifyContent:'center' }}>
                Read the full guide <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §7  MARQUEE 2 (reversed)
      ══════════════════════════════════════ */}
      <div className="rule" />
      <div className="mq-outer" style={{ padding:'18px 0', position:'relative', zIndex:1 }}>
        <div className="mq-inner rev">
          {mq.map((w,i) => (
            <span key={i} className="mq-word">{w}<span className="mq-sep"> ✦ </span></span>
          ))}
        </div>
      </div>
      <div className="rule" />

      {/* ══════════════════════════════════════
          §8a  AWS / AZURE PRIVATE INFRASTRUCTURE
      ══════════════════════════════════════ */}
      <section style={{ position:'relative', overflow:'hidden', zIndex:1 }}>
        {/* Burns background image */}
        <div style={{ position:'absolute', inset:0 }}>
          <img src="/hotboldaws.webp" loading="lazy" alt="" aria-hidden="true" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center 30%', opacity:0.75 }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg, rgba(7,10,18,0.82) 0%, rgba(7,10,18,0.35) 50%, rgba(7,10,18,0.70) 100%)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(7,10,18,0.5) 0%, transparent 15%, transparent 85%, rgba(7,10,18,0.7) 100%)' }} />
        </div>

        <div className="c" style={{ position:'relative', zIndex:1, padding:'var(--section) 0' }}>
          <div className="aws-grid">

            {/* Left — text */}
            <div className="reveal">
              <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'5px 16px', borderRadius:'24px', background:'rgba(14,165,233,0.1)', border:'1px solid rgba(14,165,233,0.25)', marginBottom:'24px' }}>
                <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#0EA5E9', boxShadow:'0 0 8px rgba(14,165,233,0.9)' }} />
                <span style={{ fontSize:'0.6rem', fontWeight:700, color:'#0EA5E9', letterSpacing:'0.18em', textTransform:'uppercase' }}>Private Infrastructure</span>
              </div>

              <h2 className="h1" style={{ marginBottom:'20px' }}>
                Private AI.{' '}<br />
                <span style={{ background:'linear-gradient(130deg,#0EA5E9,#38bdf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Zero Compromise.</span>
              </h2>

              <p className="lead" style={{ marginBottom:'32px', maxWidth:'480px' }}>
                We deploy AI on isolated, private cloud networks — your data never touches shared infrastructure. Built on <strong style={{ color:'#fff' }}>AWS</strong> and <strong style={{ color:'#fff' }}>Microsoft Azure</strong>, your models run inside fully segregated environments.
              </p>

              <div style={{ display:'flex', flexDirection:'column', gap:'14px', marginBottom:'40px' }}>
                {[
                  { icon:'🔒', title:'Network Isolation', text:'Dedicated VPCs and Azure Virtual Networks keep every client environment fully separated.' },
                  { icon:'🛡️', title:'Private Endpoint Access', text:'No public internet exposure — all traffic flows through private endpoints and secure tunnels.' },
                  { icon:'🧠', title:'Isolated Model Hosting', text:'Your fine-tuned models and proprietary data never share compute resources with other tenants.' },
                  { icon:'📍', title:'UK Data Residency', text:'Data stored and processed in UK/EU AWS and Azure regions to meet regulatory requirements.' },
                ].map(item => (
                  <div key={item.title} style={{ display:'flex', gap:'14px', alignItems:'flex-start' }}>
                    <div style={{ fontSize:'1.1rem', marginTop:'2px', flexShrink:0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize:'0.85rem', fontWeight:700, color:'#fff', marginBottom:'2px' }}>{item.title}</div>
                      <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.5)', lineHeight:1.5 }}>{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn btn-line" data-conversion="cta-private-ai-hosting"><span>Ask about private AI hosting</span><ArrowRight size={14} /></Link>
            </div>

            {/* Right — provider cards */}
            <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
              {[
                {
                  name:'Amazon Web Services', abbr:'AWS',
                  color:'#FF9900', glow:'rgba(255,153,0,0.15)',
                  points:['EC2 Dedicated Hosts & Nitro Enclaves', 'VPC with private subnets & NACLs', 'AWS PrivateLink for service endpoints', 'KMS encryption + CloudTrail audit logs', 'SageMaker on isolated compute clusters'],
                },
                {
                  name:'Microsoft Azure', abbr:'Azure',
                  color:'#0078D4', glow:'rgba(0,120,212,0.15)',
                  points:['Azure Virtual Network with NSG isolation', 'Private Endpoints & Service Endpoints', 'Azure Machine Learning on dedicated vCores', 'Confidential Computing with SGX enclaves', 'Microsoft Defender for AI workloads'],
                },
              ].map(p => (
                <div key={p.abbr} style={{ padding:'24px 28px', borderRadius:'16px', background:`rgba(8,12,26,0.08)`, border:`1px solid ${p.color}40`, boxShadow:`0 0 32px ${p.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`, backdropFilter:'blur(4px)', WebkitBackdropFilter:'blur(4px)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'16px' }}>
                    <div style={{ width:'36px', height:'36px', borderRadius:'8px', background:`${p.color}28`, border:`1px solid ${p.color}60`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.65rem', fontWeight:900, color:p.color, letterSpacing:'0.05em' }}>{p.abbr}</div>
                    <div>
                      <div style={{ fontSize:'0.85rem', fontWeight:700, color:'#fff', textShadow:'0 1px 4px rgba(0,0,0,0.8)' }}>{p.name}</div>
                      <div style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.55)', fontFamily:'var(--mono)' }}>Private network architecture</div>
                    </div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                    {p.points.map(pt => (
                      <div key={pt} style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                        <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:p.color, flexShrink:0, boxShadow:`0 0 6px ${p.color}` }} />
                        <span style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.9)', textShadow:'0 1px 6px rgba(0,0,0,0.9)', fontWeight:500 }}>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §6  WHAT WE OFFER (no fake stats)
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1 }}>
        <div className="c">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0', borderTop:'1px solid var(--border)' }}>
            {[
              { v:'6',        l:'Core AI\nservice areas' },
              { v:'Best-Fit', l:'We select the right AI\nfor every project' },
              { v:'UK',       l:'Based, serving\nbusinesses UK-wide' },
              { v:'24/7',     l:'Monitoring for managed\nsecurity clients' },
            ].map(({ v, l }, i) => (
              <div key={v} className="reveal" style={{
                padding:'48px 36px',
                borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none',
                borderBottom:'1px solid var(--border)',
              }}>
                <div className="stat-v">{v}</div>
                <div className="stat-l" style={{ whiteSpace:'pre-line' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          §8  FINAL CTA — Dramatic full-bleed
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1, overflow:'hidden' }}>
        {/* Ghost arrow */}
        <div aria-hidden style={{
          position:'absolute', right:'-5vw', top:'50%', transform:'translateY(-50%)',
          fontSize:'clamp(12rem,30vw,36rem)', fontWeight:900, lineHeight:1,
          WebkitTextStroke:'1px rgba(255,255,255,0.03)', color:'transparent',
          pointerEvents:'none', userSelect:'none', letterSpacing:'-0.05em',
        }}>→</div>

        <div className="c" style={{ position:'relative', zIndex:1 }}>
          <div className="label reveal" style={{ marginBottom:'24px' }}>Get Started</div>
          <h2 className="reveal" style={{
            fontSize:'clamp(2.5rem,9vw,8rem)', fontWeight:900, letterSpacing:'-0.05em',
            lineHeight:1.05, color:'var(--text)', marginBottom:'48px',
          }}>
            Let's find{' '}<br />
            <span className="t-outline">your first</span>{' '}<br />
            <span className="t-grad">quick win.</span>
          </h2>
          <div className="reveal" style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
            <Link to="/contact" className="btn btn-fill" data-conversion="cta-consultation-home-final"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
            <a href={PHONE_HREF} className="btn btn-line" data-conversion="click-phone"><span>{PHONE_LABEL}</span></a>
          </div>
          <p className="reveal" style={{ fontSize:'0.85rem', color:'var(--text-dimmer)', marginTop:'18px' }}>{CTA_NOTE}</p>
        </div>
      </section>
    </>
  )
}
