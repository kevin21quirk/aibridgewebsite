import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Sphere3D from '../components/Sphere3D'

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
const SVCS = [
  { n: '01', slug: 'workflow-automation',   title: 'Workflow Automation',    tag: 'AI & RPA',        desc: 'AI-driven pipelines that learn and adapt — eliminating manual tasks and boosting productivity.' },
  { n: '02', slug: 'digital-marketing',     title: 'Digital Marketing',      tag: 'AI-Powered',      desc: 'Optimise strategies, target audiences effectively, and drive higher engagement and conversion.' },
  { n: '03', slug: 'cybersecurity',         title: 'Cybersecurity',          tag: 'Real-Time',       desc: 'AI-enhanced security that detects threats in real time and safeguards your critical data.' },
  { n: '04', slug: 'data-analytics',        title: 'Data Analytics',         tag: 'Insight Engine',  desc: 'Advanced AI analytics that enable data-driven decisions and improved business outcomes.' },
  { n: '05', slug: 'custom-software',       title: 'Custom Software',        tag: 'Full-Stack',      desc: 'Tailored AI-powered software solutions built to meet your exact business requirements.' },
  { n: '06', slug: 'technology-consulting', title: 'Technology Consulting',  tag: 'Strategic',       desc: 'Expert guidance through every step of your digital transformation and AI adoption journey.' },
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

const EVENT_SITE = 'https://aibridgelivelabs.com'

const EV_SCHEDULE = [
  { time:'8:30am',        icon:'👋', title:'Sign in & Welcome',   kind:'break'   },
  { time:'9:00 – 9:40',  icon:'💡', tag:'Part 1', title:'The AI Revolution',   kind:'session', col:'#6366f1' },
  { time:'9:40 – 10:10', icon:'📢', tag:'Part 2', title:'PR in the Age of AI', kind:'session', col:'#06b6d4' },
  { time:'10:10 – 10:40',icon:'☕', title:'Tea & Coffee Break',    kind:'break'   },
  { time:'10:40 – 11:40',icon:'🛠️', tag:'Part 3', title:'Live App Build',      kind:'session', col:'#a78bfa' },
  { time:'11:40 – 12:30',icon:'🤝', title:'Networking & Q&A',     kind:'break'   },
]

const EV_SESSIONS = [
  {
    part:1, time:'9:00 – 9:40', title:'The AI Revolution for Business',
    presenter:'AI Bridge Solutions', col:'#6366f1',
    logo:'/aibridgelogo.png', logoInvert:true, logoPadded:false, bgImg:'/Part1.webp',
    tagline:'An in-depth look at how AI is reshaping the business landscape and how to put it to work for you.',
    overview:'This opening session is an exploration of how artificial intelligence is reshaping the business landscape. Discover how AI tools, automation, and machine-learning strategies can project your company to the forefront of your industry — from streamlining operations to unlocking entirely new revenue streams.',
    learn:[
      {icon:'🌐', title:'Cross-Sector Impact', text:'How AI is already transforming businesses across every sector.'},
      {icon:'🛠️', title:'Practical Tools', text:'AI tools you can implement immediately in your workflows.'},
      {icon:'📉', title:'Cost & Efficiency', text:'Real cost savings and efficiency gains from AI automation.'},
      {icon:'🚀', title:'AI-First Strategy', text:'Build a sustainable, AI-first strategy for growth.'},
    ]
  },
  {
    part:2, time:'9:40 – 10:10', title:'PR in the Age of AI',
    presenter:'Firstname Communications', col:'#06b6d4',
    logo:'/fnc.png', logoInvert:false, logoPadded:true, bgImg:'/Part2.webp',
    tagline:'Position your brand, craft a compelling AI narrative, and turn media attention into momentum.',
    overview:'Firstname Communications are specialists in PR for the IT and AI sectors. In this session they share how to position your brand, craft compelling narratives around technology adoption, and leverage media attention to amplify your AI story.',
    learn:[
      {icon:'📰', title:'Craft Your Story', text:'Shape your AI narrative for maximum media impact.'},
      {icon:'🧠', title:'Thought Leadership', text:'Build authority and credibility in the technology space.'},
      {icon:'🎯', title:'IT & AI PR', text:'PR strategies built specifically for IT and AI companies.'},
      {icon:'📣', title:'Social Strategy', text:'Social media playbooks for tech-forward brands.'},
    ]
  },
  {
    part:3, time:'10:40 – 11:40', title:'Live Build: App in an Afternoon',
    presenter:'AI Bridge Solutions', col:'#a78bfa',
    logo:'/aibridgelogo.png', logoInvert:true, logoPadded:false, bgImg:'/Part3.webp',
    tagline:'Theory meets reality. Watch a fully functional app built from scratch — live, unscripted, in real time.',
    overview:'This is where theory meets reality. Watch as a fully functional application is built from scratch — live on stage, in real time. This hands-on demonstration showcases how AI-powered development works: from initial concept through to deployment, all within the session time.',
    learn:[
      {icon:'🏗️', title:'Zero to Deployed', text:'A real application built from nothing, live on stage.'},
      {icon:'🤖', title:'AI Coding Live', text:'AI tools writing, debugging, and deploying in real time.'},
      {icon:'⚡', title:'Concept to Product', text:'Go from idea to working product in a single session.'},
      {icon:'💬', title:'Live Q&A', text:'Ask anything about the process as it unfolds.'},
    ]
  },
]

function StarField() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W = window.innerWidth, H = 900, raf, t = 0

    // Use ResizeObserver on parent to reliably get section dimensions
    const setSize = () => {
      const p = canvas.parentElement
      const w = p ? p.offsetWidth  : window.innerWidth
      const h = p ? p.offsetHeight : 900
      if (w > 10 && h > 10) { W = canvas.width = w; H = canvas.height = h }
    }
    canvas.width = W; canvas.height = H
    setSize()
    const ro = new ResizeObserver(setSize)
    ro.observe(canvas.parentElement || document.body)
    window.addEventListener('resize', setSize)

    // Stars — warm golds, cool blues, whites
    const stars = Array.from({ length: 280 }, () => {
      const rnd = Math.random()
      const col = rnd > 0.88 ? [255,210,120] : rnd > 0.75 ? [160,190,255] : [255,255,255]
      return { x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.2,
        a: Math.random() * 0.65 + 0.25, sp: Math.random() * 0.02 + 0.004,
        ph: Math.random() * Math.PI * 2, col, bright: Math.random() > 0.92 }
    })

    // Shooting stars — always start OFF-screen left/top edge, travel right-down
    const shooters = []
    const SCOLS = [[255,255,255],[255,255,255],[14,165,233],[167,139,250],[0,255,163]]
    const mkShooter = () => {
      const col = SCOLS[Math.floor(Math.random() * SCOLS.length)]
      const speed = Math.random() * 8 + 10        // 10–18 px per frame
      const angle = (Math.random() * 25 + 15) * Math.PI / 180
      // start from left edge or top edge
      const fromLeft = Math.random() > 0.35
      return {
        x: fromLeft ? -50 : Math.random() * W,
        y: fromLeft ? Math.random() * H * 0.7 : -50,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        tailLen: Math.random() * 140 + 120,       // 120–260 px tail
        width: Math.random() * 2.5 + 2,           // 2–4.5 px
        col, life: 0, maxLife: Math.random() * 80 + 80,
      }
    }
    const spawnShooter = () => { if (shooters.length < 6) shooters.push(mkShooter()) }
    // Pre-fill 3 shooters at random progress so screen isn't empty on load
    for (let i = 0; i < 3; i++) {
      const s = mkShooter()
      const skip = Math.floor(Math.random() * s.maxLife * 0.6)
      s.x += s.vx * skip; s.y += s.vy * skip; s.life = skip
      shooters.push(s)
    }

    // Pulsar rings
    const pulsars = []
    const PCOLS = [[99,102,241],[6,182,212],[167,139,250],[14,165,233],[0,255,163]]
    const mkPulsar = () => pulsars.length < 5 && pulsars.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 0, maxR: Math.random() * 180 + 60,
      life: 0, maxLife: 90, col: PCOLS[Math.floor(Math.random() * PCOLS.length)],
    })

    // Nebulas
    const NEBULAS = [
      { px:0.1,  py:0.2,  r:380, col:[99,102,241]  },
      { px:0.9,  py:0.75, r:320, col:[6,182,212]   },
      { px:0.5,  py:0.45, r:260, col:[167,139,250] },
      { px:0.75, py:0.12, r:220, col:[14,165,233]  },
      { px:0.2,  py:0.82, r:280, col:[79,70,229]   },
    ]

    // Constellation nodes
    const nodes = Array.from({ length: 32 }, () => ({ x: Math.random(), y: Math.random() }))

    const draw = () => {
      t++

      // Paint solid background each frame — this IS the clear
      ctx.fillStyle = '#05070f'
      ctx.fillRect(0, 0, W, H)

      // Nebulas
      NEBULAS.forEach(n => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.005 + n.px * 8)
        const g = ctx.createRadialGradient(n.px*W, n.py*H, 0, n.px*W, n.py*H, n.r)
        g.addColorStop(0,   `rgba(${n.col},${0.18 + 0.07 * pulse})`)
        g.addColorStop(0.5, `rgba(${n.col},${0.06 + 0.03 * pulse})`)
        g.addColorStop(1,   `rgba(${n.col},0)`)
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      })

      // Constellation lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * W
          const dy = (nodes[i].y - nodes[j].y) * H
          const d = Math.sqrt(dx*dx + dy*dy)
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(nodes[i].x*W, nodes[i].y*H); ctx.lineTo(nodes[j].x*W, nodes[j].y*H)
            ctx.strokeStyle = `rgba(120,160,255,${0.07*(1-d/130)})`; ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      }

      // Stars
      stars.forEach(s => {
        const alpha = s.a * (0.45 + 0.55 * Math.sin(t * s.sp + s.ph))
        const [r,g,b] = s.col
        if (s.r > 0.7) {
          const grd = ctx.createRadialGradient(s.x*W, s.y*H, 0, s.x*W, s.y*H, s.r * 4)
          grd.addColorStop(0, `rgba(${r},${g},${b},${alpha*0.2})`); grd.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(s.x*W, s.y*H, s.r*4, 0, Math.PI*2); ctx.fill()
        }
        ctx.beginPath(); ctx.arc(s.x*W, s.y*H, s.r, 0, Math.PI*2)
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`; ctx.fill()
        if (s.bright && s.r > 1.1) {
          const cl = s.r * 7
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha*0.5})`; ctx.lineWidth = 0.6
          ctx.beginPath(); ctx.moveTo(s.x*W-cl,s.y*H); ctx.lineTo(s.x*W+cl,s.y*H); ctx.stroke()
          ctx.beginPath(); ctx.moveTo(s.x*W,s.y*H-cl); ctx.lineTo(s.x*W,s.y*H+cl); ctx.stroke()
        }
      })

      // Pulsars
      if (t % 60 === 0) mkPulsar()
      for (let i = pulsars.length - 1; i >= 0; i--) {
        const p = pulsars[i]; p.r = (p.life/p.maxLife)*p.maxR; p.life++
        const a = (1 - p.life/p.maxLife) * 0.3
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2)
        ctx.strokeStyle = `rgba(${p.col},${a})`; ctx.lineWidth = 1.5; ctx.stroke()
        if (p.r > 15) {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r*0.55, 0, Math.PI*2)
          ctx.strokeStyle = `rgba(${p.col},${a*0.4})`; ctx.lineWidth = 0.8; ctx.stroke()
        }
        if (p.life >= p.maxLife) pulsars.splice(i, 1)
      }

      // Shooting stars
      if (t % 22 === 0) spawnShooter()
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i]
        s.x += s.vx; s.y += s.vy; s.life++
        const progress = s.life / s.maxLife
        // Fade in fast, hold bright, fade out near end
        const alpha = progress < 0.15
          ? progress / 0.15
          : progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1

        const [r,g,b] = s.col
        // Outer soft glow trail
        const g1 = ctx.createLinearGradient(s.x, s.y, s.x - s.vx*(s.tailLen*1.4), s.y - s.vy*(s.tailLen*1.4))
        g1.addColorStop(0, `rgba(${r},${g},${b},${alpha*0.25})`)
        g1.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx*(s.tailLen*1.4), s.y - s.vy*(s.tailLen*1.4))
        ctx.strokeStyle = g1; ctx.lineWidth = s.width * 3; ctx.stroke()

        // Bright core trail
        const g2 = ctx.createLinearGradient(s.x, s.y, s.x - s.vx*s.tailLen, s.y - s.vy*s.tailLen)
        g2.addColorStop(0,   `rgba(${r},${g},${b},${alpha})`)
        g2.addColorStop(0.2, `rgba(${r},${g},${b},${alpha*0.7})`)
        g2.addColorStop(1,   `rgba(${r},${g},${b},0)`)
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx*s.tailLen, s.y - s.vy*s.tailLen)
        ctx.strokeStyle = g2; ctx.lineWidth = s.width; ctx.stroke()

        // Bright glowing head
        const gH = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 8)
        gH.addColorStop(0, `rgba(255,255,255,${alpha})`)
        gH.addColorStop(0.4, `rgba(${r},${g},${b},${alpha*0.8})`)
        gH.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.fillStyle = gH; ctx.beginPath(); ctx.arc(s.x, s.y, 8, 0, Math.PI*2); ctx.fill()

        if (s.life >= s.maxLife || s.x > W+300 || s.y > H+100) shooters.splice(i, 1)
      }

      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('resize', setSize) }
  }, [])
  return <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
}

function useVW() {
  const [vw, setVW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1280)
  useEffect(() => {
    const fn = () => setVW(window.innerWidth)
    window.addEventListener('resize', fn, { passive: true })
    return () => window.removeEventListener('resize', fn)
  }, [])
  return vw
}

function EventSection() {
  const vw = useVW()
  const isMob = vw < 640
  const isTab = vw < 900
  const [rot, setRot] = useState(60)
  const [dragging, setDragging] = useState(false)
  const autoRef = useRef(true)
  const dragX = useRef(0)
  const rotStart = useRef(0)
  const raf = useRef(null)

  useEffect(() => {
    let last = performance.now()
    const tick = (now) => {
      if (autoRef.current) setRot(r => r + (now - last) * 0.018)
      last = now
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  const onPD = (e) => {
    setDragging(true); autoRef.current = false
    dragX.current = e.clientX; rotStart.current = rot
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPM = (e) => { if (!dragging) return; setRot(rotStart.current + (e.clientX - dragX.current) * 0.5) }
  const onPU = () => { setDragging(false); setTimeout(() => { autoRef.current = true }, 3000) }

  const R = isMob ? 190 : isTab ? 290 : 400
  const CARD_W = isMob ? 200 : isTab ? 240 : 290
  const GLOBE_SIZE = isMob ? 140 : isTab ? 180 : 240
  const CAR_H = isMob ? 260 : isTab ? 320 : 380
  const step = 360 / EV_SESSIONS.length

  return (
    <section style={{ position:'relative', overflow:'hidden', padding:'var(--section) 0 calc(var(--section) * 1.1)', background:'#05070f' }}>
      {/* Star field */}
      <StarField />
      {/* Top/bottom section blends */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'80px', background:'linear-gradient(180deg,#05070f,transparent)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'80px', background:'linear-gradient(0deg,#05070f,transparent)', pointerEvents:'none', zIndex:0 }} />
      {/* Ambient glows */}
      <div style={{ position:'absolute', top:'15%', left:'5%', width:'500px', height:'500px', borderRadius:'50%', background:'rgba(79,70,229,0.07)', filter:'blur(120px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'15%', right:'5%', width:'500px', height:'500px', borderRadius:'50%', background:'rgba(6,182,212,0.07)', filter:'blur(120px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,rgba(14,165,233,0.5),transparent)' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,rgba(99,102,241,0.3),transparent)' }} />

      <div className="c" style={{ position:'relative', zIndex:1 }}>

        {/* HEADING */}
        <div className="ev-head" style={{ textAlign:'center', marginBottom:'64px' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 20px', borderRadius:'24px', background:'rgba(14,165,233,0.1)', border:'1px solid rgba(14,165,233,0.25)', marginBottom:'24px' }}>
            <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#0EA5E9', boxShadow:'0 0 10px rgba(14,165,233,0.9)', animation:'pulseGlow 2s infinite' }} />
            <span style={{ fontSize:'0.65rem', fontWeight:700, color:'#0EA5E9', letterSpacing:'0.18em', textTransform:'uppercase' }}>Upcoming Event · 2nd September 2026</span>
          </div>
          <h2 className="h1" style={{ marginBottom:'16px' }}>
            AI Bridge <span style={{ background:'linear-gradient(130deg,#0EA5E9 0%,#E0F4FF 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Live Labs</span>
          </h2>
          <p className="lead" style={{ maxWidth:'580px', margin:'0 auto 10px' }}>
            An exclusive half-day event for business leaders — three expert sessions, a live app build, networking and refreshments, all for just <strong style={{ color:'#fff' }}>£10</strong>.
          </p>
          <p style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.32)', fontFamily:'var(--mono)', letterSpacing:'0.06em' }}>
            Sign in from 8:30am · AI Bridge Solutions · in partnership with Firstname Communications
          </p>
        </div>

        {/* SCHEDULE PIPELINE */}
        <div style={{ marginBottom:'80px' }}>
          <div style={{ textAlign:'center', marginBottom:'32px' }}>
            <span style={{ fontSize:'0.55rem', fontFamily:'var(--mono)', letterSpacing:'0.28em', textTransform:'uppercase', color:'rgba(255,255,255,0.28)' }}>The Schedule</span>
          </div>
          <div style={{ overflowX:'auto', paddingBottom:'12px' }}>
            <div style={{ display:'flex', alignItems:'flex-start', minWidth:'760px', position:'relative' }}>
              <div style={{ position:'absolute', top:'50%', left:'4%', right:'4%', height:'2px', background:'linear-gradient(90deg,rgba(99,102,241,0.35),rgba(14,165,233,0.5),rgba(6,182,212,0.4),rgba(14,165,233,0.5),rgba(167,139,250,0.35),rgba(255,255,255,0.08))', transform:'translateY(-50%)', zIndex:0 }} />
              {EV_SCHEDULE.map((stop, i) => {
                const isTop = i % 2 === 0
                const nc = stop.col || 'rgba(255,255,255,0.2)'
                const isSess = stop.kind === 'session'
                const cardBg = isSess ? nc + '18' : 'rgba(255,255,255,0.03)'
                const cardBdr = isSess ? nc + '45' : 'rgba(255,255,255,0.07)'
                const card = (
                  <div style={{ padding:'10px 12px', borderRadius:'10px', background:cardBg, border:`1px solid ${cardBdr}`, textAlign:'center', width:'100%', boxSizing:'border-box' }}>
                    {stop.tag && <div style={{ fontSize:'0.48rem', fontWeight:800, color:nc, letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'3px' }}>{stop.tag}</div>}
                    <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#fff', lineHeight:1.2, marginBottom:'3px' }}>{stop.title}</div>
                    <div style={{ fontSize:'0.52rem', color:'rgba(255,255,255,0.35)', fontFamily:'var(--mono)' }}>{stop.time}</div>
                  </div>
                )
                return (
                  <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', position:'relative', zIndex:1, padding:'0 4px' }}>
                    {isTop ? <div style={{ marginBottom:'10px', width:'100%' }}>{card}</div> : <div style={{ height:'90px' }} />}
                    <div style={{ width:'38px', height:'38px', borderRadius:'50%', background:isSess ? nc + '20' : 'rgba(255,255,255,0.05)', border:`2px solid ${isSess ? nc + '70' : 'rgba(255,255,255,0.1)'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.95rem', flexShrink:0, boxShadow:isSess ? `0 0 16px ${nc}50` : 'none' }}>
                      {stop.icon}
                    </div>
                    {!isTop ? <div style={{ marginTop:'10px', width:'100%' }}>{card}</div> : <div style={{ height:'90px' }} />}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3D SESSION CAROUSEL */}
        <div style={{ textAlign:'center', marginBottom:'28px' }}>
          <span style={{ fontSize:'0.55rem', fontFamily:'var(--mono)', letterSpacing:'0.28em', textTransform:'uppercase', color:'rgba(255,255,255,0.28)' }}>The Sessions · Drag to explore</span>
        </div>
        <div
          style={{ position:'relative', height:`${CAR_H}px`, perspective:`${isMob ? 700 : 1200}px`, display:'flex', alignItems:'center', justifyContent:'center', cursor:dragging ? 'grabbing' : 'grab', userSelect:'none', marginBottom:'16px' }}
          onPointerDown={onPD} onPointerMove={onPM} onPointerUp={onPU} onPointerCancel={onPU}
        >
          {/* Earth globe */}
          <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:`${GLOBE_SIZE}px`, height:`${GLOBE_SIZE}px`, borderRadius:'50%', overflow:'hidden', boxShadow:'0 0 80px rgba(30,144,255,0.25), 0 0 30px rgba(14,165,233,0.2)', zIndex:2, pointerEvents:'none' }}>
            <img src="/earth.jpg" alt="Earth" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center center' }} />
            <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 60%)' }} />
          </div>
          <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:`${GLOBE_SIZE + 8}px`, height:`${GLOBE_SIZE + 8}px`, borderRadius:'50%', border:'2px solid rgba(100,200,255,0.3)', boxShadow:'0 0 20px rgba(60,160,255,0.25)', zIndex:2, pointerEvents:'none' }} />
          {/* Session cards */}
          {EV_SESSIONS.map((s, i) => {
            const angle = rot - step * i
            const depth = Math.cos((angle * Math.PI) / 180)
            const opacity = 0.45 + 0.55 * ((depth + 1) / 2)
            return (
              <div key={s.part} style={{ position:'absolute', top:'50%', left:'50%', width:`${CARD_W}px`, marginLeft:`${-CARD_W/2}px`, marginTop:`${isMob ? -80 : -105}px`, transform:`rotateY(${angle}deg) translateZ(${R}px) rotateY(${-angle}deg)`, opacity, zIndex:depth >= 0 ? 3 : 1 }}>
                <div
                  style={{ padding: isMob ? '0.9rem 1rem' : '1.6rem 1.75rem', borderRadius:'1.25rem', background:'rgba(14,20,45,0.88)', backdropFilter:'blur(24px)', WebkitBackdropFilter:'blur(24px)', border:'1px solid rgba(255,255,255,0.18)', boxShadow:'inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 24px rgba(0,0,0,0.35)', transition:'border-color .3s, box-shadow .3s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = s.col; e.currentTarget.style.boxShadow = `0 8px 40px ${s.col}55, inset 0 1px 0 rgba(255,255,255,0.15)` }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 24px rgba(0,0,0,0.35)' }}
                >
                  {/* Logo */}
                  {s.logoPadded ? (
                    <div style={{ width:'180px', height:'64px', marginBottom:'0.65rem', backgroundImage:`url('${s.logo}')`, backgroundRepeat:'no-repeat', backgroundPosition:'center left', backgroundSize:'auto 96px' }} />
                  ) : (
                    <div style={{ display:'flex', alignItems:'center', minHeight:'50px', marginBottom:'0.8rem' }}>
                      <img src={s.logo} alt={s.presenter} style={{ height:'42px', width:'auto', maxWidth:'190px', objectFit:'contain', filter:s.logoInvert ? 'invert(1) brightness(2)' : 'none' }} />
                    </div>
                  )}
                  <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px' }}>
                    <span style={{ fontSize:'0.65rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.1em', color:'#fff', background:s.col, padding:'0.28rem 0.7rem', borderRadius:'9999px', boxShadow:`0 2px 10px ${s.col}80`, border:'1px solid rgba(255,255,255,0.25)' }}>Part {s.part}</span>
                    <span style={{ fontSize:'0.72rem', fontWeight:600, color:'rgba(255,255,255,0.5)', marginLeft:'auto', fontFamily:'var(--mono)' }}>{s.time}</span>
                  </div>
                  <h3 style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', marginBottom:'6px', lineHeight:1.3 }}>{s.title}</h3>
                  <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.45)', margin:0 }}>Presented by {s.presenter}</p>
                </div>
              </div>
            )
          })}
        </div>
        <p style={{ textAlign:'center', color:'rgba(255,255,255,0.22)', fontSize:'0.78rem', fontStyle:'italic', marginBottom:'52px' }}>Drag to rotate · Hover a card to highlight</p>

        {/* CTA */}
        <div className="ev-cta-row" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'24px', flexWrap:'wrap' }}>
          <a href={EVENT_SITE} target="_blank" rel="noopener noreferrer"
            style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 40px', borderRadius:'8px', background:'linear-gradient(135deg,#0EA5E9,#0284C7)', color:'#fff', fontWeight:700, fontSize:'0.95rem', letterSpacing:'0.04em', textDecoration:'none', boxShadow:'0 8px 32px rgba(14,165,233,0.4)', transition:'transform .25s, box-shadow .25s' }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 16px 48px rgba(14,165,233,0.6)' }}
            onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 8px 32px rgba(14,165,233,0.4)' }}
          ><span>Find Out More &amp; Book</span><ArrowRight size={16} /></a>
          <span style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.25)', fontFamily:'var(--mono)', letterSpacing:'0.06em' }}>aibridgelivelabs.com · Limited places available</span>
        </div>
      </div>

    </section>
  )
}

function EventBanner() {
  const [gone, setGone] = useState(false)
  if (gone) return null
  return (
    <div className="ev-banner" style={{ background:'linear-gradient(90deg,rgba(14,165,233,0.14),rgba(14,165,233,0.07),rgba(14,165,233,0.14))', borderBottom:'1px solid rgba(14,165,233,0.22)', padding:'9px 64px 9px 24px', display:'flex', alignItems:'center', justifyContent:'center', gap:'14px', position:'relative', zIndex:100 }}>
      <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#0EA5E9', boxShadow:'0 0 8px rgba(14,165,233,0.9)', animation:'pulseGlow 2s infinite', flexShrink:0 }} />
      <span className="ev-banner-text" style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.85)', fontWeight:500, textAlign:'center' }}>
        <strong style={{ color:'#fff' }}>AI Bridge Live Labs</strong> — 2nd September 2026 &middot; An exclusive AI event for business leaders
      </span>
      <a href={EVENT_SITE} target="_blank" rel="noopener noreferrer" className="ev-banner-link"
        style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'5px 14px', borderRadius:'20px', background:'rgba(14,165,233,0.2)', border:'1px solid rgba(14,165,233,0.45)', color:'#0EA5E9', fontWeight:700, fontSize:'0.72rem', letterSpacing:'0.1em', textDecoration:'none', flexShrink:0, whiteSpace:'nowrap' }}
      >Find Out More</a>
      <button onClick={() => setGone(true)} style={{ position:'absolute', right:'16px', background:'none', border:'none', color:'rgba(255,255,255,0.3)', cursor:'pointer', padding:'4px', fontSize:'1.2rem', lineHeight:1 }} aria-label="Dismiss">&times;</button>
    </div>
  )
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
      <EventBanner />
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
          <Sphere3D />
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

          <div style={{ maxWidth:'600px' }}>
            <div className="label reveal" style={{ marginBottom:'28px' }}>
              Pioneering AI Technologies · UK Based
            </div>

            <h1 className="disp reveal" style={{ color:'var(--text)', marginBottom:'36px' }}>
              <span className="t-outline" style={{ display:'block' }}>WE BUILD</span>
              <span style={{ display:'block', color:'var(--text)' }}>AI THAT</span>
              <span className="t-grad" style={{ display:'block' }}>WORKS.</span>
            </h1>

            <p className="lead reveal" style={{ maxWidth:'440px', marginBottom:'36px' }}>
              At AI Bridge Solutions, we specialise in delivering cutting-edge AI technologies that drive innovation, efficiency, and success for businesses worldwide.
            </p>

            <div className="reveal" style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
              <Link to="/contact" className="btn btn-fill">
                <span>Start your journey</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-line">
                <span>Explore services</span>
              </Link>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="hero-stats" style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', marginTop:'80px', paddingTop:'24px', borderTop:'1px solid var(--border)', flexWrap:'wrap', gap:'16px' }}>
            <div style={{ display:'flex', gap:'40px', flexWrap:'wrap' }}>
              {[['6','Core Services'],['Best-Fit','AI Selection'],['UK','Based'],['24/7','Support']].map(([v,l]) => (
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

      <EventSection />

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
          <img src="/visualairoom.webp" alt="" aria-hidden="true"
            style={{ width:'100%', height:'100%', objectFit:'cover', filter:'brightness(0.65) saturate(0.7)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, transparent 50%, var(--bg) 100%)' }} />
          <div style={{ position:'absolute', bottom:'28px', left:'32px' }}>
            <p style={{ fontSize:'0.58rem', fontFamily:'var(--mono)', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', margin:0 }}>AI Bridge</p>
            <p style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', margin:'4px 0 0' }}>Intelligent Spaces</p>
          </div>
        </div>
        <div className="img-strip-right" style={{ position:'relative', overflow:'hidden' }}>
          <img src="/aibridgechip.webp" alt="" aria-hidden="true"
            style={{ width:'100%', height:'100%', objectFit:'cover', filter:'brightness(0.65) saturate(0.7)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to left, transparent 50%, var(--bg) 100%)' }} />
          <div style={{ position:'absolute', bottom:'28px', right:'32px', textAlign:'right' }}>
            <p style={{ fontSize:'0.58rem', fontFamily:'var(--mono)', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', margin:0 }}>Technology</p>
            <p style={{ fontSize:'1.1rem', fontWeight:700, color:'#fff', margin:'4px 0 0' }}>Built for Scale</p>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          §4  SERVICES ACCORDION
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1, paddingTop:0 }}>
        <div className="c">
          <div className="reveal" style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:'48px', gap:'24px', flexWrap:'wrap' }}>
            <div>
              <div className="label" style={{ marginBottom:'16px' }}>What We Do</div>
              <h2 className="h1" style={{ color:'var(--text)' }}>
                Services that<br /><span className="t-grad">scale with you.</span>
              </h2>
            </div>
            <Link to="/services" className="btn btn-line" style={{ flexShrink:0 }}>View all</Link>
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
                All your AI.<br /><span className="t-grad">One place.</span>
              </h2>
              <p className="lead" style={{ marginBottom:'36px' }}>
                Our platform gives your business immediate access to hundreds of AI models, intelligent workflow automation, data analysis tools, and custom application development — all in one secure, managed environment.
              </p>
              <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
                <Link to="/ai-platform" className="btn btn-fill"><span>Explore platform</span><ArrowRight size={16} /></Link>
                <Link to="/training" className="btn btn-line"><span>AI Training</span></Link>
              </div>
            </div>

            {/* Platform visual */}
            <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              <div style={{ position:'relative', borderRadius:'14px', overflow:'hidden', boxShadow:'0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(123,92,255,0.18)' }}>
                <img src="/aibridgelaptop.webp" alt="AI Bridge platform"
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
          §6  WHAT WE OFFER (no fake stats)
      ══════════════════════════════════════ */}
      <section className="s" style={{ position:'relative', zIndex:1 }}>
        <div className="c">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0', borderTop:'1px solid var(--border)' }}>
            {[
              { v:'6',        l:'Core AI\nservice areas' },
              { v:'Best-Fit', l:'We select the right AI\nfor every project' },
              { v:'UK',       l:'Based, globally\ndelivered' },
              { v:'24/7',     l:'Support &\nmonitoring' },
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
          <img src="/hotboldaws.webp" alt="" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center 30%', opacity:0.75 }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg, rgba(7,10,18,0.82) 0%, rgba(7,10,18,0.35) 50%, rgba(7,10,18,0.70) 100%)' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(7,10,18,0.5) 0%, transparent 15%, transparent 85%, rgba(7,10,18,0.7) 100%)' }} />
        </div>

        <div className="c" style={{ position:'relative', zIndex:1, padding:'var(--section) 0' }}>
          <div className="aws-grid">

            {/* Left — text */}
            <div className="reveal">
              <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'5px 16px', borderRadius:'24px', background:'rgba(14,165,233,0.1)', border:'1px solid rgba(14,165,233,0.25)', marginBottom:'24px' }}>
                <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#0EA5E9', boxShadow:'0 0 8px rgba(14,165,233,0.9)' }} />
                <span style={{ fontSize:'0.6rem', fontWeight:700, color:'#0EA5E9', letterSpacing:'0.18em', textTransform:'uppercase' }}>Enterprise Infrastructure</span>
              </div>

              <h2 className="h1" style={{ marginBottom:'20px' }}>
                Private AI.<br />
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

              <Link to="/contact" className="btn btn-fill"><span>Discuss your infrastructure</span><ArrowRight size={16} /></Link>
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
            Begin your<br />
            <span className="t-outline">AI journey</span><br />
            <span className="t-grad">today.</span>
          </h2>
          <div className="reveal" style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
            <Link to="/contact" className="btn btn-fill"><span>Talk to our team</span><ArrowRight size={16} /></Link>
            <a href="tel:+447359969266" className="btn btn-line"><span>+44 7359 969266</span></a>
          </div>
        </div>
      </section>
    </>
  )
}
