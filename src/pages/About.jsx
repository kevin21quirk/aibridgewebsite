import { useEffect, useRef, useState } from 'react'
import { HOURS, HOURS_NOTE, PRIMARY_CTA } from '../data/site'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/* ── Animated circuit-board / particle canvas ── */
function CircuitCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    let t = 0
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const COLS = ['rgba(0,255,163', 'rgba(14,165,233', 'rgba(139,92,246']
    const travelers = Array.from({ length: 24 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0012, vy: (Math.random() - 0.5) * 0.0012,
      size: Math.random() * 2 + 0.8,
      col: COLS[Math.floor(Math.random() * COLS.length)],
      bright: Math.random() * 0.4 + 0.25,
    }))
    const nodes = Array.from({ length: 60 }, () => ({
      x: Math.random(), y: Math.random(),
      ph: Math.random() * Math.PI * 2, sp: Math.random() * 0.4 + 0.2,
    }))
    const draw = () => {
      t += 0.008
      ctx.clearRect(0, 0, W, H)
      /* connection lines between nearby nodes */
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * W
          const dy = (nodes[i].y - nodes[j].y) * H
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 160) {
            ctx.strokeStyle = `rgba(255,255,255,${0.045 * (1 - d / 160)})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(nodes[i].x * W, nodes[i].y * H)
            ctx.lineTo(nodes[j].x * W, nodes[j].y * H)
            ctx.stroke()
          }
        }
      }
      /* pulsing node dots */
      nodes.forEach(n => {
        const op = 0.12 + 0.1 * Math.sin(t * n.sp + n.ph)
        ctx.beginPath()
        ctx.arc(n.x * W, n.y * H, 1.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(14,165,233,${op})`
        ctx.fill()
      })
      /* traveling glow dots */
      travelers.forEach(d => {
        d.x = ((d.x + d.vx) + 1) % 1
        d.y = ((d.y + d.vy) + 1) % 1
        const cx = d.x * W, cy = d.y * H
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, d.size * 10)
        grd.addColorStop(0, `${d.col},${d.bright * 0.7})`)
        grd.addColorStop(1, `${d.col},0)`)
        ctx.beginPath(); ctx.arc(cx, cy, d.size * 10, 0, Math.PI * 2)
        ctx.fillStyle = grd; ctx.fill()
        ctx.beginPath(); ctx.arc(cx, cy, d.size, 0, Math.PI * 2)
        ctx.fillStyle = `${d.col},${d.bright})`; ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
}

const MVV = [
  { n: '01', title: 'Our Vision', tag: 'Looking Ahead', desc: "To be a global catalyst for technological innovation, empowering businesses with cutting-edge AI solutions that drive success, foster growth, and shape a brighter future." },
  { n: '02', title: 'Our Mission', tag: 'Why We Exist', desc: "To provide exceptional technology services and consultancy, tailored to each client's unique needs — enabling businesses to thrive in the digital age through AI." },
  { n: '03', title: 'Our Motto', tag: 'How We Work', desc: "Innovate, Transform, Succeed. Our dedication to fostering innovation, facilitating transformative change, and ensuring client success is at the heart of everything we do." },
]

const VALUES = [
  { title: 'Innovation First', desc: 'We continuously push the boundaries of what AI can achieve, bringing the latest breakthroughs to every client engagement.' },
  { title: 'Client Partnership', desc: "We treat every client as a long-term partner, investing deeply in understanding their goals and delivering tailored solutions." },
  { title: 'Excellence', desc: 'Our rigorous standards ensure every solution we deliver is world-class, thoroughly tested and built to last.' },
  { title: 'Global Impact', desc: 'From SMEs to enterprise corporations, our solutions create meaningful impact across industries worldwide.' },
]

const row = { padding: '36px 0', borderBottom: '1px solid var(--border)', display: 'grid', gap: '40px', alignItems: 'start' }

export default function About() {
  const [hoverMVV, setHoverMVV] = useState(null)
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/persontalkingtoai.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', opacity: 0.55, pointerEvents: 'none', filter: 'saturate(0.75) brightness(0.7)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.92) 30%, rgba(26,47,80,0.55) 58%, rgba(26,47,80,0.15) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>About AI Bridge Solutions</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>TRANSFORMING</span>{' '}
            <span style={{ display: 'block', color: 'var(--text)' }}>TECHNOLOGY</span>{' '}
            <span className="t-grad" style={{ display: 'block' }}>INTO YOUR ADVANTAGE.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '540px', marginBottom: '40px' }}>
            UK-based AI specialists empowering businesses to thrive in the age of intelligent technology — from strategy through to delivery and ongoing support.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/contact" data-conversion="cta-contact-about-1" className="btn btn-fill"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
            <Link to="/services" className="btn btn-line"><span>Our services</span></Link>
          </div>
        </div>
      </section>

      {/* ─── VISION / MISSION / MOTTO ─── */}
      <section style={{ paddingBottom:'var(--section)', background:'var(--bg)', position:'relative', overflow:'hidden' }}>
        <div className="c">
          <div className="reveal" style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'56px' }}>
            <div style={{ width:'24px', height:'1px', background:'#0EA5E9', boxShadow:'0 0 6px rgba(14,165,233,0.8)' }} />
            <span style={{ fontSize:'0.56rem', fontFamily:'var(--mono)', letterSpacing:'0.32em', textTransform:'uppercase', color:'#0EA5E9' }}>Who We Are</span>
          </div>
          <div style={{ borderTop:'1px solid var(--border)' }}>
            {MVV.map(({ n, title, tag, desc }, i) => {
              const accentRgb = ['rgba(0,255,163','rgba(14,165,233','rgba(123,92,255'][i]
              const accent    = ['#00FFA3','#0EA5E9','#7B5CFF'][i]
              const isH       = hoverMVV === i
              const words     = title.split(' ')
              return (
                <div key={n}
                  onMouseEnter={() => setHoverMVV(i)}
                  onMouseLeave={() => setHoverMVV(null)}
                  className="mvv-padding reveal"
                  style={{ position:'relative', overflow:'hidden', padding:'60px 0 60px 28px', borderBottom:'1px solid var(--border)', transitionDelay:`${i*0.1}s`, background: isH ? `linear-gradient(90deg,${accentRgb},0.06) 0%,transparent 55%)` : 'transparent', transition:'background 0.4s var(--ease)' }}
                >
                  {/* Ghost number */}
                  <div style={{ position:'absolute', right:'-0.02em', top:'50%', transform:'translateY(-50%)', fontSize:'clamp(7rem,14vw,13rem)', fontWeight:900, lineHeight:1, color:`${accentRgb},${isH?0.07:0.028})`, fontFamily:'var(--mono)', letterSpacing:'-0.05em', userSelect:'none', pointerEvents:'none', transition:'color 0.4s' }}>{n}</div>
                  {/* Left accent bar */}
                  <div style={{ position:'absolute', left:0, top:0, bottom:0, width:'2px', background:`linear-gradient(to bottom,${accent},transparent)`, opacity: isH ? 1 : 0.35, transition:'opacity 0.4s' }} />
                  <div className="grid-half" style={{ gap:'56px', position:'relative', zIndex:1 }}>
                    <div>
                      {/* Tag chip */}
                      <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'5px 12px', borderRadius:'4px', marginBottom:'22px', border:`1px solid ${accentRgb},0.3)`, background:`${accentRgb},0.08)` }}>
                        <div style={{ width:'4px', height:'4px', borderRadius:'50%', background:accent, animation:'pulseGlow 2s infinite' }} />
                        <span style={{ fontSize:'0.55rem', fontFamily:'var(--mono)', letterSpacing:'0.28em', color:accent, textTransform:'uppercase' }}>{tag}</span>
                      </div>
                      {/* Title — last word gradient */}
                      <div style={{ fontSize:'clamp(2.4rem,4.5vw,4.2rem)', fontWeight:900, letterSpacing:'-0.04em', lineHeight:1.05 }}>
                        {words.map((word, wi) => wi < words.length - 1
                          ? <span key={wi} style={{ display:'block', color:'var(--text)' }}>{word}</span>
                          : <span key={wi} style={{ display:'block', background:`linear-gradient(90deg,${accent} 0%,rgba(255,255,255,0.75) 100%)`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{word}</span>
                        )}
                      </div>
                    </div>
                    {/* Description */}
                    <p style={{ fontSize:'0.95rem', color:'rgba(236,236,244,0.58)', lineHeight:1.8, borderLeft:`1px solid ${accentRgb},${isH?0.4:0.14})`, paddingLeft:'32px', margin:0, transition:'border-color 0.4s' }}>{desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section style={{ position:'relative', overflow:'hidden', paddingTop:'var(--section)', paddingBottom:'var(--section)', background:'var(--bg-2)' }}>
        {/* Photo layer */}
        <img src="/hotboldaws.webp" alt="" aria-hidden="true"
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:'center 55%', opacity:0.42, filter:'brightness(0.6) saturate(0.75)', pointerEvents:'none' }} />
        {/* Gradient vignette */}
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 50%, rgba(31,56,96,0.35) 0%, rgba(17,29,48,0.72) 75%)', pointerEvents:'none', zIndex:1 }} />
        {/* Circuit canvas */}
        <CircuitCanvas />
        {/* Moving spotlight sweep */}
        <div style={{ position:'absolute', top:'-30%', left:'-20%', width:'70%', height:'160%', background:'radial-gradient(ellipse, rgba(0,255,163,0.04) 0%, transparent 65%)', animation:'floatCard 8s ease-in-out infinite', pointerEvents:'none', zIndex:1 }} />

        <div className="c" style={{ position:'relative', zIndex:2 }}>
          {/* Header */}
          <div className="reveal" style={{ marginBottom:'60px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px' }}>
              <div style={{ width:'24px', height:'1px', background:'var(--mint)', boxShadow:'0 0 6px rgba(0,255,163,0.8)' }} />
              <span style={{ fontSize:'0.56rem', fontFamily:'var(--mono)', letterSpacing:'0.32em', textTransform:'uppercase', color:'var(--mint)' }}>Our Values</span>
            </div>
            <h2 className="h1" style={{ maxWidth:'680px' }}>What Drives Everything We Do</h2>
          </div>

          {/* Streaming data bars */}
          <div style={{ display:'flex', flexDirection:'column', gap:'3px', marginTop:'8px' }}>
            {[
              { title:'Innovation First',   desc:'We continuously push the boundaries of what AI can achieve, bringing the latest breakthroughs to every client engagement.',  col:'rgba(0,255,163',  del:'0.1s' },
              { title:'Client Partnership', desc:'We treat every client as a long-term partner, investing deeply in understanding their goals and delivering tailored solutions.', col:'rgba(14,165,233', del:'0.2s' },
              { title:'Excellence',         desc:'Our rigorous standards ensure every solution we deliver is world-class, thoroughly tested and built to last.',                  col:'rgba(139,92,246', del:'0.3s' },
              { title:'Global Impact',      desc:'From SMEs to enterprise corporations, our solutions create meaningful impact across industries worldwide.',                     col:'rgba(245,158,11', del:'0.4s' },
            ].map(({ title, desc, col, del }, i) => (
              <div key={title} className="reveal" style={{ position:'relative', overflow:'hidden', padding:'26px 32px', background:`linear-gradient(90deg,${col},0.12) 0%,${col},0.05) 28%,rgba(255,255,255,0.018) 65%,transparent 100%)`, borderTop:`1px solid ${col},0.22)`, transitionDelay:del }}
                onMouseEnter={e => { e.currentTarget.style.background=`linear-gradient(90deg,${col},0.2) 0%,${col},0.08) 35%,rgba(255,255,255,0.03) 70%,transparent 100%)` }}
                onMouseLeave={e  => { e.currentTarget.style.background=`linear-gradient(90deg,${col},0.12) 0%,${col},0.05) 28%,rgba(255,255,255,0.018) 65%,transparent 100%)` }}
              >
                {/* Scan sweep */}
                <div style={{ position:'absolute', inset:0, background:`linear-gradient(90deg,transparent,${col},0.06),transparent)`, animation:'scanH 7s ease-in-out infinite', animationDelay:`${i*1.75}s`, pointerEvents:'none' }} />
                {/* Content */}
                <div style={{ display:'flex', alignItems:'center', gap:'20px', position:'relative', zIndex:1 }}>
                  <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:`${col},1)`, boxShadow:`0 0 10px ${col},0.8)`, animation:'pulseGlow 2.5s ease-in-out infinite', animationDelay:del, flexShrink:0 }} />
                  <span style={{ fontSize:'clamp(0.9rem,1.6vw,1.1rem)', fontWeight:800, color:'#fff', letterSpacing:'-0.01em', flexShrink:0, minWidth:'clamp(130px,15vw,195px)' }}>{title}</span>
                  <div style={{ width:'1px', height:'22px', background:`${col},0.32)`, flexShrink:0 }} />
                  <span style={{ fontSize:'0.79rem', color:'rgba(236,236,244,0.5)', lineHeight:1.65, flex:1 }}>{desc}</span>
                  <span style={{ fontSize:'0.52rem', fontFamily:'var(--mono)', letterSpacing:'0.22em', color:`${col},0.38)`, flexShrink:0 }}>{String(i+1).padStart(2,'0')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LOCATION + CONTACT ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="grid-half" style={{ alignItems: 'start' }}>
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>UK Based · Globally Delivered</div>
              <h2 className="h1" style={{ marginBottom: '28px' }}>Rooted in the UK. Reaching the World.</h2>
              <p className="lead" style={{ marginBottom: '16px' }}>
                Headquartered in Northamptonshire, we partner with organisations across the UK and internationally — combining local presence with global AI capability.
              </p>
              <p className="lead" style={{ marginBottom: '40px' }}>
                Every engagement is led by senior AI practitioners with deep industry knowledge and a genuine commitment to long-term client success.
              </p>
              <Link to="/contact" data-conversion="cta-contact-about-2" className="btn btn-fill"><span>{PRIMARY_CTA}</span><ArrowRight size={16} /></Link>
            </div>
            <div style={{ paddingLeft: '40px', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {[
                ['Phone', '+44 7359 969266'],
                ['Email', 'support@aibridgesolutions.co.uk'],
                ['Hours', `${HOURS}\n${HOURS_NOTE}`],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="label" style={{ marginBottom: '8px', color: 'var(--violet)' }}>{label}</div>
                  <p style={{ color: 'var(--text)', lineHeight: 1.7, fontSize: '0.9rem', whiteSpace: 'pre-line' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
