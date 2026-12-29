import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PqcVideo from './PqcVideo'
import { CTA_NOTE, PRIMARY_CTA } from '../data/site'
import { ArrowRight, Lock, Unlock, Database, Laptop, Server, ExternalLink } from 'lucide-react'

/* ── Lattice canvas — a quiet cryptographic mesh behind the section ── */
function LatticeCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, raf
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const nodes = Array.from({ length: 46 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045, vy: (Math.random() - 0.5) * 0.00045,
    }))
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      nodes.forEach(n => {
        n.x = (n.x + n.vx + 1) % 1; n.y = (n.y + n.vy + 1) % 1
      })
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * W, dy = (nodes[i].y - nodes[j].y) * H
          const d = Math.hypot(dx, dy)
          if (d < 150) {
            ctx.beginPath(); ctx.moveTo(nodes[i].x * W, nodes[i].y * H); ctx.lineTo(nodes[j].x * W, nodes[j].y * H)
            ctx.strokeStyle = `rgba(14,165,233,${0.09 * (1 - d / 150)})`; ctx.lineWidth = 1; ctx.stroke()
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath(); ctx.arc(n.x * W, n.y * H, 1.4, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(224,244,255,0.3)'; ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
}

function SourceLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pqc-src">
      {children} <ExternalLink size={11} style={{ display:'inline', verticalAlign:'-1px' }} />
    </a>
  )
}

const HARVEST_DATA = ['Personal and customer information', 'Financial and commercial records', 'Healthcare information', 'Government and critical infrastructure data', 'Intellectual property', 'Sensitive business communications']

const COMPANIES = ['Amazon', 'Anthropic', 'Apple', 'Cloudflare', 'Google', 'Microsoft', 'OpenAI', 'Oracle']

const DEFENDERS = ['Identifying vulnerabilities before they are exploited', 'Analysing code for weaknesses at scale', 'Detecting suspicious activity in real time', 'Improving the depth and coverage of security testing', 'Accelerating cryptographic research']
const ATTACKERS = ['Discovering vulnerabilities faster', 'Automating reconnaissance against targets', 'Developing more convincing phishing attacks', 'Accelerating exploitation attempts', 'Analysing large volumes of stolen or intercepted data']

const PQC_PARTS = [
  ['Quantum-resistant key establishment', 'New ways for two parties to agree encryption keys securely — the role RSA and ECC key exchange play today — built on mathematics believed hard for quantum and conventional machines alike.'],
  ['Quantum-resistant digital signatures', 'Signatures that software, documents and identities can rely on long-term — the standards behind verified updates, credentials and trust chains of the future.'],
  ['Secure communication protocols', 'The secure connections behind websites, applications and cloud services are already beginning to support post-quantum algorithms — protection that arrives through well-engineered infrastructure.'],
  ['Cryptographic agility', 'The ability to replace or upgrade cryptographic algorithms without redesigning an entire application or infrastructure — arguably the most valuable design property a system can have today.'],
]

const LAYERS = [
  ['Data protection', 'Protecting business information, customer records and sensitive application data through appropriate encryption and access controls — at rest and in transit.'],
  ['Identity & access management', 'Ensuring users have appropriate access to systems and information, with permissions and authentication controls designed around their responsibilities.'],
  ['Multi-factor authentication', 'Strengthening account security with additional identity verification — authenticator apps, passkeys, hardware security keys, time-based one-time passwords and step-up authentication for sensitive operations, where supported by the application and authentication provider.'],
  ['Cloud security & AWS', 'Amazon Web Services is actively developing and deploying post-quantum capabilities. We monitor developments in AWS post-quantum cryptography and assess how emerging capabilities can be incorporated into appropriate application and infrastructure designs.'],
  ['Financial & payment security', 'Payment data needs particularly careful protection: secure payment integrations, encrypted communications, strong authentication, restricted access and secure handling of payment-related information. Where payment providers handle cardholder data, appropriate payment-provider security and PCI DSS requirements remain essential — post-quantum migration is part of the wider cryptographic transition, not a replacement for payment security standards.'],
]
const RING_R = [58, 92, 126, 160, 192]

export default function PqcSection() {
  const [layer, setLayer] = useState(0)
  const mq = [...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES]

  return (
    <section id="post-quantum-security" style={{ position:'relative', zIndex:1, overflow:'hidden', background:'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 30%, var(--bg-2) 70%, var(--bg) 100%)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
      <style>{`
        .pqc-wrap { position:relative; z-index:1; max-width:var(--max-w); margin:0 auto; padding:calc(var(--section) + 40px) var(--pad-x) var(--section); }
        .pqc-h2 { font-size:clamp(1.9rem,4.4vw,3.6rem); font-weight:900; letter-spacing:-0.035em; line-height:1.02; color:var(--text); margin:0 0 18px; }
        .pqc-h3 { font-size:clamp(1.5rem,3.2vw,2.9rem); font-weight:800; letter-spacing:-0.03em; line-height:1.05; color:var(--text); margin:0 0 16px; }
        .pqc-kicker { display:flex; align-items:center; gap:12px; margin-bottom:26px; font-size:0.56rem; font-family:var(--mono); letter-spacing:0.32em; text-transform:uppercase; color:#7dd3fc; }
        .pqc-kicker::before { content:''; width:28px; height:1px; background:#0EA5E9; box-shadow:0 0 6px rgba(14,165,233,0.8); }
        .pqc-lead { font-size:clamp(1rem,1.5vw,1.2rem); line-height:1.75; color:var(--text-dim); max-width:760px; }
        .pqc-body { font-size:0.95rem; line-height:1.75; color:var(--text-dim); }
        .pqc-small { font-size:0.78rem; line-height:1.6; color:var(--text-dimmer); }
        .pqc-band { margin-top:clamp(72px,9vw,128px); }
        .pqc-split { display:grid; grid-template-columns:1fr 1fr; gap:clamp(32px,5vw,72px); align-items:center; }
        .pqc-src { display:inline-flex; align-items:center; gap:4px; font-size:0.7rem; font-weight:600; letter-spacing:0.06em; color:#7dd3fc; text-decoration:none; border-bottom:1px dotted rgba(125,211,252,0.5); }
        .pqc-src:hover { color:#E0F4FF; }
        .pqc-note { border-left:2px solid #0EA5E9; padding:4px 0 4px 18px; margin-top:22px; font-size:0.84rem; line-height:1.65; color:var(--text-dim); }

        /* RSA / ECC tokens and the effort meters */
        .pqc-algos { display:flex; gap:clamp(18px,3vw,44px); margin:26px 0 8px; flex-wrap:wrap; }
        .pqc-algo .tok { font-size:clamp(2.6rem,6vw,5rem); font-weight:900; letter-spacing:-0.04em; line-height:0.95; -webkit-text-stroke:1.8px rgba(255,255,255,0.55); color:transparent; }
        .pqc-algo .why { font-size:0.62rem; font-family:var(--mono); letter-spacing:0.14em; text-transform:uppercase; color:#7dd3fc; margin-top:8px; }
        .pqc-meter { margin-top:14px; }
        .pqc-meter .lbl { display:flex; justify-content:space-between; gap:12px; font-size:0.78rem; color:var(--text-dim); margin-bottom:6px; }
        .pqc-meter .lbl b { color:var(--text); font-weight:700; white-space:nowrap; }
        .pqc-meter .bar { height:6px; border-radius:3px; background:rgba(255,255,255,0.08); overflow:hidden; }
        .pqc-meter .fill { height:100%; width:0; border-radius:3px; background:linear-gradient(90deg,#0EA5E9,#E0F4FF); box-shadow:0 0 12px rgba(14,165,233,0.7); transition:width 1.6s var(--ease) .3s; }
        .reveal.in .pqc-meter .fill { width:var(--w); }

        /* Harvest now, decrypt later — a moving diagram */
        .pqc-hv { display:flex; align-items:flex-start; margin-top:30px; }
        .pqc-hv-node { flex:0 0 132px; text-align:center; }
        .pqc-hv-ico { width:64px; height:64px; margin:0 auto 12px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#E0F4FF; background:radial-gradient(circle at 35% 30%, rgba(14,165,233,0.35), rgba(14,165,233,0.06)); border:1px solid rgba(14,165,233,0.55); box-shadow:0 0 26px rgba(14,165,233,0.3); }
        .pqc-hv-node.future .pqc-hv-ico { animation:pqcPulse 2.6s ease-in-out infinite; }
        .pqc-hv-node .t { font-size:0.62rem; font-family:var(--mono); letter-spacing:0.2em; text-transform:uppercase; color:#7dd3fc; }
        .pqc-hv-node .d { font-size:0.8rem; line-height:1.45; color:var(--text-dim); margin-top:6px; }
        .pqc-hv-link { flex:1 1 auto; min-width:40px; position:relative; height:64px; }
        .pqc-hv-link::before { content:''; position:absolute; left:0; right:0; top:31px; height:2px; background:linear-gradient(90deg, rgba(14,165,233,0.6), rgba(224,244,255,0.25)); }
        .pqc-hv-link.wait::before { background:repeating-linear-gradient(90deg, rgba(224,244,255,0.35) 0 6px, transparent 6px 12px); }
        .pqc-hv-link .cap { position:absolute; left:0; right:0; top:42px; text-align:center; font-size:0.58rem; font-family:var(--mono); letter-spacing:0.12em; text-transform:uppercase; color:var(--text-dimmer); }
        .pqc-pkt { position:absolute; top:24px; left:0; width:16px; height:16px; margin-left:-8px; border-radius:4px; background:#E0F4FF; box-shadow:0 0 14px rgba(224,244,255,0.9); animation:pqcTravel 2.4s linear infinite; }
        .pqc-pkt:nth-child(2) { animation-delay:.8s; } .pqc-pkt:nth-child(3) { animation-delay:1.6s; }
        .pqc-hv-link.wait .pqc-pkt { animation-duration:7s; background:#0EA5E9; box-shadow:0 0 14px rgba(14,165,233,0.9); }
        @keyframes pqcTravel { 0% { left:0; opacity:0; } 12% { opacity:1; } 88% { opacity:1; } 100% { left:100%; opacity:0; } }
        @keyframes pqcTravelY { 0% { top:0; opacity:0; } 12% { opacity:1; } 88% { opacity:1; } 100% { top:100%; opacity:0; } }
        @keyframes pqcPulse { 0%,100% { box-shadow:0 0 22px rgba(14,165,233,0.3); } 50% { box-shadow:0 0 44px rgba(224,244,255,0.55); } }
        .pqc-tags { display:flex; flex-wrap:wrap; gap:10px; margin-top:26px; }
        .pqc-tag { padding:9px 16px; border-radius:999px; font-size:0.78rem; font-weight:600; color:var(--text); border:1px solid rgba(14,165,233,0.35); background:rgba(14,165,233,0.07); animation:floatCard 6s ease-in-out infinite; }

        /* NCSC roadmap */
        .pqc-road { position:relative; display:grid; grid-template-columns:repeat(3,1fr); gap:clamp(18px,3vw,48px); margin-top:38px; padding-top:44px; }
        .pqc-road::before { content:''; position:absolute; left:0; right:0; top:10px; height:2px; background:linear-gradient(90deg, #0EA5E9, #E0F4FF); opacity:.55; }
        .pqc-road::after { content:''; position:absolute; top:6px; left:0; width:120px; height:10px; border-radius:5px; background:linear-gradient(90deg, transparent, #E0F4FF, transparent); filter:blur(2px); animation:pqcBeam 5s ease-in-out infinite; }
        @keyframes pqcBeam { 0% { left:-10%; opacity:0; } 15% { opacity:1; } 85% { opacity:1; } 100% { left:100%; opacity:0; } }
        .pqc-stop { position:relative; }
        .pqc-stop::before { content:''; position:absolute; left:0; top:-42px; width:18px; height:18px; border-radius:50%; background:#0EA5E9; border:3px solid var(--bg-2); box-shadow:0 0 0 2px #0EA5E9, 0 0 22px rgba(14,165,233,0.9); }
        .pqc-year { font-size:clamp(3rem,7.5vw,6.4rem); font-weight:900; letter-spacing:-0.05em; line-height:0.9; }
        .pqc-stop p { font-size:0.92rem; line-height:1.6; color:var(--text-dim); margin:14px 0 0; max-width:340px; }

        /* The three signals */
        .pqc-signals { display:grid; grid-template-columns:repeat(3,1fr); margin-top:clamp(48px,6vw,80px); border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
        .pqc-signal { padding:34px clamp(18px,2.6vw,40px); }
        .pqc-signal + .pqc-signal { border-left:1px solid var(--border); }
        .pqc-signal .who { font-size:0.62rem; font-family:var(--mono); letter-spacing:0.2em; text-transform:uppercase; color:#7dd3fc; }
        .pqc-signal .fig { font-size:clamp(2.6rem,5.4vw,4.6rem); font-weight:900; letter-spacing:-0.045em; line-height:1; margin:14px 0 6px; -webkit-text-stroke:1.8px rgba(255,255,255,0.55); color:transparent; }
        .pqc-signal .cap { font-size:1rem; font-weight:700; color:var(--text); margin-bottom:12px; }
        .pqc-fips { display:flex; flex-direction:column; gap:7px; margin:4px 0 14px; }
        .pqc-fips span { font-size:0.8rem; color:var(--text-dim); }
        .pqc-fips b { font-family:var(--mono); font-size:0.8rem; color:#E0F4FF; margin-right:10px; }
        .pqc-mq { margin-top:28px; padding:20px 0; border-bottom:1px solid var(--border); }
        .pqc-mq .mq-word { font-size:clamp(1.1rem,2.2vw,1.8rem); letter-spacing:0.04em; color:rgba(236,236,244,0.75); padding:0 28px; }

        /* Quote */
        .pqc-quote { margin:clamp(56px,7vw,96px) 0 0; }
        .pqc-quote .l1 { display:block; font-size:clamp(2rem,5.6vw,5.2rem); font-weight:900; letter-spacing:-0.04em; line-height:0.98; -webkit-text-stroke:1.8px rgba(255,255,255,0.55); color:transparent; }
        .pqc-quote .l2 { display:block; font-size:clamp(2rem,5.6vw,5.2rem); font-weight:900; letter-spacing:-0.04em; line-height:1.02; }

        /* AI both ways */
        .pqc-ai { display:grid; grid-template-columns:1fr auto 1fr; gap:clamp(20px,3vw,48px); align-items:center; margin-top:34px; }
        .pqc-ai-col h3 { font-size:0.62rem; font-family:var(--mono); letter-spacing:0.2em; text-transform:uppercase; margin:0 0 14px; color:#7dd3fc; }
        .pqc-ai-col.r h3 { color:var(--text-dimmer); }
        .pqc-ai-col ul { list-style:none; margin:0; padding:0; display:grid; gap:10px; }
        .pqc-ai-col li { position:relative; padding:12px 16px; font-size:0.9rem; line-height:1.45; color:var(--text); border-radius:10px; background:linear-gradient(90deg, rgba(14,165,233,0.03), rgba(14,165,233,0.14)); border-right:2px solid #0EA5E9; text-align:right; }
        .pqc-ai-col.r li { text-align:left; border-right:0; border-left:2px solid rgba(255,255,255,0.4); background:linear-gradient(90deg, rgba(255,255,255,0.09), rgba(255,255,255,0.015)); color:var(--text-dim); }
        .pqc-orb { position:relative; width:clamp(120px,14vw,180px); aspect-ratio:1; border-radius:50%; display:flex; align-items:center; justify-content:center; background:radial-gradient(circle at 35% 30%, rgba(14,165,233,0.55), rgba(14,165,233,0.08) 70%); box-shadow:0 0 70px rgba(14,165,233,0.4); }
        .pqc-orb span { font-size:clamp(2rem,4vw,3.2rem); font-weight:900; letter-spacing:-0.04em; color:#fff; }
        .pqc-orb::before, .pqc-orb::after { content:''; position:absolute; inset:-14px; border-radius:50%; border:1px dashed rgba(224,244,255,0.45); animation:spin 18s linear infinite; }
        .pqc-orb::after { inset:-30px; border-color:rgba(14,165,233,0.4); animation-duration:30s; animation-direction:reverse; }

        /* Key-establishment lanes */
        .pqc-hs { display:grid; grid-template-columns:auto 1fr auto; gap:clamp(14px,2.4vw,32px); align-items:center; margin-top:34px; }
        .pqc-end { text-align:center; font-size:0.62rem; font-family:var(--mono); letter-spacing:0.16em; text-transform:uppercase; color:var(--text-dim); }
        .pqc-end .pqc-hv-ico { width:72px; height:72px; }
        .pqc-lane { position:relative; padding:8px 0 20px; }
        .pqc-lane .name { display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; font-size:0.8rem; color:var(--text-dim); margin-bottom:12px; }
        .pqc-lane .name b { color:var(--text); }
        .pqc-lane .track { position:relative; height:2px; background:rgba(255,255,255,0.22); }
        .pqc-lane .track i { position:absolute; top:-6px; left:0; width:14px; height:14px; margin-left:-7px; border-radius:50%; background:rgba(255,255,255,0.75); animation:pqcTravel 3.2s linear infinite; }
        .pqc-lane.new .track { height:3px; background:linear-gradient(90deg,#0EA5E9,#E0F4FF); box-shadow:0 0 14px rgba(14,165,233,0.7); }
        .pqc-lane.new .track i { background:#E0F4FF; box-shadow:0 0 18px #E0F4FF; animation-duration:2.2s; }
        .pqc-rows { margin-top:38px; border-top:1px solid var(--border); }
        .pqc-rowi { position:relative; display:grid; grid-template-columns:64px minmax(0,1.1fr) minmax(0,1.4fr); gap:18px; align-items:baseline; padding:24px 0; border-bottom:1px solid var(--border); transition:background .3s, border-color .3s; }
        .pqc-rowi::before { content:''; position:absolute; left:0; top:0; bottom:0; width:2px; background:linear-gradient(to bottom,#E0F4FF,#0EA5E9); transform:scaleY(0); transform-origin:bottom; transition:transform .38s var(--ease); }
        .pqc-rowi:hover { background:linear-gradient(90deg, rgba(14,165,233,0.07), transparent 70%); border-color:rgba(14,165,233,0.28); }
        .pqc-rowi:hover::before { transform:scaleY(1); }
        .pqc-rowi .n { font-size:0.65rem; font-weight:700; font-family:var(--mono); letter-spacing:0.15em; color:var(--text-dimmer); padding-left:14px; }
        .pqc-rowi .t { font-size:clamp(1.15rem,2.2vw,1.9rem); font-weight:800; letter-spacing:-0.025em; line-height:1.1; color:var(--text); }
        .pqc-rowi .d { font-size:0.88rem; line-height:1.65; color:var(--text-dim); }

        /* Layers of security */
        .pqc-layers { display:grid; grid-template-columns:minmax(260px,0.8fr) 1.2fr; gap:clamp(28px,5vw,72px); align-items:center; margin-top:38px; }
        .pqc-rings { width:100%; max-width:440px; margin:0 auto; display:block; overflow:visible; }
        .pqc-ring { fill:none; stroke:rgba(224,244,255,0.45); stroke-width:1.5; stroke-dasharray:3 8; transform-box:fill-box; transform-origin:center; animation:spin 60s linear infinite; transition:stroke .3s, stroke-width .3s; }
        .pqc-ring:nth-of-type(even) { animation-direction:reverse; }
        .pqc-ring.on { stroke:#0EA5E9; stroke-width:4; stroke-dasharray:none; filter:drop-shadow(0 0 10px rgba(14,165,233,0.9)); }
        .pqc-layer { display:block; width:100%; text-align:left; background:none; border:0; border-bottom:1px solid var(--border); padding:18px 0 18px 18px; position:relative; font-family:inherit; color:inherit; }
        .pqc-layer::before { content:''; position:absolute; left:0; top:0; bottom:0; width:2px; background:linear-gradient(to bottom,#E0F4FF,#0EA5E9); transform:scaleY(0); transform-origin:bottom; transition:transform .38s var(--ease); }
        .pqc-layer.on::before { transform:scaleY(1); }
        .pqc-layer .t { display:flex; align-items:baseline; gap:14px; font-size:clamp(1.05rem,1.8vw,1.5rem); font-weight:800; letter-spacing:-0.02em; color:var(--text-dim); transition:color .3s; }
        .pqc-layer.on .t { color:var(--text); }
        .pqc-layer .t i { font-style:normal; font-size:0.62rem; font-family:var(--mono); letter-spacing:0.15em; color:var(--text-dimmer); }
        .pqc-layer .d { font-size:0.86rem; line-height:1.65; color:var(--text-dim); max-height:0; opacity:0; overflow:hidden; transition:max-height .45s var(--ease), opacity .3s, margin .3s; }
        .pqc-layer.on .d { max-height:260px; opacity:1; margin-top:8px; }
        .pqc-layer:focus-visible { outline:2px solid #0EA5E9; outline-offset:2px; }

        /* CTA */
        .pqc-cta { position:relative; margin-top:clamp(80px,10vw,140px); text-align:center; }
        .pqc-cta::before { content:''; position:absolute; left:50%; top:50%; width:min(900px,100%); height:420px; transform:translate(-50%,-50%); background:radial-gradient(ellipse, rgba(14,165,233,0.16) 0%, rgba(14,165,233,0.04) 45%, transparent 70%); pointer-events:none; }
        .pqc-cta > * { position:relative; }

        @media (max-width: 900px) {
          .pqc-split, .pqc-layers { grid-template-columns:1fr; }
          .pqc-signals { grid-template-columns:1fr; }
          .pqc-signal + .pqc-signal { border-left:0; border-top:1px solid var(--border); }
          .pqc-ai { grid-template-columns:1fr; justify-items:center; }
          .pqc-ai-col { width:100%; }
          .pqc-ai-col li, .pqc-ai-col.r li { text-align:left; border-right:0; border-left:2px solid #0EA5E9; }
          .pqc-ai-col.r li { border-left-color:rgba(255,255,255,0.4); }
          .pqc-ai .pqc-orb { order:-1; margin:20px 0 30px; }
          .pqc-rowi { grid-template-columns:44px 1fr; }
          .pqc-rowi .d { grid-column:2; }
        }
        @media (max-width: 680px) {
          .pqc-road { grid-template-columns:1fr; padding-top:0; padding-left:34px; gap:34px; }
          .pqc-road::before { left:8px; right:auto; top:0; bottom:0; width:2px; height:auto; background:linear-gradient(180deg,#0EA5E9,#E0F4FF); }
          .pqc-road::after { display:none; }
          .pqc-stop::before { left:-34px; top:14px; }
          .pqc-hv { flex-direction:column; align-items:center; }
          .pqc-hv-node { flex:none; width:100%; max-width:260px; }
          .pqc-hv-link { flex:none; width:2px; height:70px; min-width:0; margin:10px 0; }
          .pqc-hv-link::before { left:0; right:auto; top:0; bottom:0; width:2px; height:auto; }
          .pqc-hv-link.wait::before { background:repeating-linear-gradient(180deg, rgba(224,244,255,0.35) 0 6px, transparent 6px 12px); }
          .pqc-hv-link .cap { left:16px; right:auto; top:26px; white-space:nowrap; text-align:left; }
          .pqc-pkt { top:0; left:1px; margin:-8px 0 0 -8px; animation-name:pqcTravelY; }
          .pqc-hs { grid-template-columns:1fr; justify-items:center; }
          .pqc-hs > div:nth-child(2) { width:100%; }
          .pqc-algo .tok, .pqc-signal .fig, .pqc-quote .l1 { -webkit-text-stroke-width:1.1px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pqc-wrap * { animation:none !important; }
          .pqc-pkt, .pqc-lane .track i { display:none; }
        }
      `}</style>

      <LatticeCanvas />

      <div className="pqc-wrap">

        {/* ── 1 · INTRODUCTION ─────────────────────────── */}
        <div className="pqc-kicker reveal">Cybersecurity · Post-Quantum Era</div>
        <h1 className="pqc-h2 reveal">
          POST-QUANTUM SECURITY:{' '}<br />
          <span className="t-grad">THE NEXT EVOLUTION OF DIGITAL SECURITY</span>
        </h1>
        <p className="reveal" style={{ fontSize:'clamp(1.15rem,2vw,1.5rem)', fontWeight:700, color:'var(--text)', marginBottom:'18px', letterSpacing:'-0.01em' }}>
          Is your business ready for the post-quantum era?
        </p>
        <p className="pqc-lead reveal">
          The technology protecting information across the internet is evolving. Quantum computing, advances in
          AI-assisted research and changing cybersecurity requirements are accelerating the need to rethink how
          sensitive information is protected — and the organisations that plan ahead will be the ones that stay secure.
        </p>

        {/* Promotional video with its talking presenter — the centrepiece of the section */}
        <PqcVideo />

        {/* ── 2 · WHY ENCRYPTION MUST EVOLVE ───────────── */}
        <div className="pqc-band pqc-split" style={{ alignItems:'start' }}>
          <div className="reveal">
            <div className="pqc-kicker">The problem</div>
            <h2 className="pqc-h3">Why today's encryption <span className="t-grad">needs to evolve</span></h2>
            <p className="pqc-body">
              Much of today's public-key cryptography — the machinery behind secure websites, banking, digital
              signatures and secure key exchange — relies on mathematical problems that conventional computers
              cannot practically solve.
            </p>
            <div className="pqc-algos">
              <div className="pqc-algo"><div className="tok">RSA</div><div className="why">Factoring very large numbers</div></div>
              <div className="pqc-algo"><div className="tok">ECC</div><div className="why">Discrete logarithm problems</div></div>
            </div>
            <p className="pqc-small" style={{ marginBottom:'6px' }}>How hard are RSA and ECC (Elliptic Curve Cryptography) to break? Illustrative, not to scale.</p>
            <div className="pqc-meter"><div className="lbl"><span>Today's conventional computers</span><b>Impractical</b></div><div className="bar"><div className="fill" style={{ '--w':'100%' }} /></div></div>
            <div className="pqc-meter"><div className="lbl"><span>Publicly known quantum computers today</span><b>Not at practical scale</b></div><div className="bar"><div className="fill" style={{ '--w':'94%' }} /></div></div>
            <div className="pqc-meter"><div className="lbl"><span>A sufficiently capable, fault-tolerant quantum computer</span><b>Feasible in principle</b></div><div className="bar"><div className="fill" style={{ '--w':'14%' }} /></div></div>
            <p className="pqc-note" role="note">
              That future machine does not exist today, and current RSA and ECC — including ordinary banking
              encryption — are not being broken. But security migration takes years, and the planning has to happen
              before the capability arrives, not after.
            </p>
          </div>

          <div className="reveal">
            <div className="pqc-kicker">The risk that starts now</div>
            <h2 className="pqc-h3" style={{ fontSize:'clamp(1.3rem,2.4vw,2.1rem)' }}>"Harvest now, decrypt later"</h2>
            <p className="pqc-body">
              Attackers may collect encrypted information today and store it, in the hope that future technological
              advances will allow them to decrypt it.
            </p>
            <div className="pqc-hv" role="img" aria-label="Diagram: encrypted data is intercepted and copied today, stored for years, and could be decrypted in future if quantum capability arrives">
              <div className="pqc-hv-node"><div className="pqc-hv-ico"><Lock size={26} /></div><div className="t">Today</div><div className="d">Encrypted data crosses the internet</div></div>
              <div className="pqc-hv-link"><span className="pqc-pkt" /><span className="pqc-pkt" /><span className="pqc-pkt" /><span className="cap">Copied</span></div>
              <div className="pqc-hv-node"><div className="pqc-hv-ico"><Database size={26} /></div><div className="t">Stored</div><div className="d">Held for years, still encrypted</div></div>
              <div className="pqc-hv-link wait"><span className="pqc-pkt" /><span className="cap">Waiting</span></div>
              <div className="pqc-hv-node future"><div className="pqc-hv-ico"><Unlock size={26} /></div><div className="t">Future</div><div className="d">Readable if the capability arrives</div></div>
            </div>
            <p className="pqc-small" style={{ marginTop:'26px' }}>Most exposed: information that must stay confidential for many years.</p>
            <div className="pqc-tags" style={{ marginTop:'12px' }}>
              {HARVEST_DATA.map((d, i) => <span key={d} className="pqc-tag" style={{ animationDelay:`${i * 0.7}s` }}>{d}</span>)}
            </div>
            <p className="pqc-small" style={{ marginTop:'18px' }}>
              This is a recognised long-term security concern — not evidence that encrypted information is
              currently being decrypted.
            </p>
          </div>
        </div>

        {/* ── 3 · WHO IS RAISING THE CONCERN ───────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker reveal">Not speculation — published policy</div>
          <h2 className="pqc-h3 reveal">The organisations <span className="t-grad">setting the direction</span></h2>
          <p className="pqc-body reveal" style={{ maxWidth:'820px' }}>
            This is not a prediction from individual technology commentators. Government security agencies,
            standards bodies and the largest technology companies in the world are all formally preparing for
            the same transition.
          </p>

          {/* NCSC roadmap */}
          <div className="reveal" style={{ marginTop:'46px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'10px' }}>
              <h3 style={{ fontSize:'1.15rem', fontWeight:800, color:'var(--text)', margin:0 }}>UK National Cyber Security Centre (NCSC) — the migration roadmap</h3>
              <SourceLink href="https://www.ncsc.gov.uk/guidance/pqc-migration-timelines">NCSC migration timelines</SourceLink>
            </div>
            <div className="pqc-road">
              <div className="pqc-stop"><div className="pqc-year t-grad">2028</div><p>Complete cryptographic discovery and assessment — understand which systems depend on vulnerable cryptography and produce an initial migration plan.</p></div>
              <div className="pqc-stop"><div className="pqc-year t-grad">2031</div><p>Complete the highest-priority migration activities and refine the plan for full migration.</p></div>
              <div className="pqc-stop"><div className="pqc-year t-grad">2035</div><p>Complete migration to post-quantum cryptography across systems, services and products.</p></div>
            </div>
            <p className="pqc-small" style={{ marginTop:'26px', maxWidth:'900px' }}>
              These are migration targets and planning milestones — not dates on which current encryption suddenly
              stops working. The NCSC has also stated that recent theoretical research into lattice cryptography does
              not represent a practical threat to the standardised ML-KEM and ML-DSA algorithms, and its recommendation
              to continue PQC migration is unchanged.{' '}
              <SourceLink href="https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research">NCSC statement</SourceLink>
            </p>
          </div>

          {/* NSA · NIST · Industry */}
          <div className="pqc-signals reveal">
            <div className="pqc-signal">
              <div className="who">US National Security Agency (NSA)</div>
              <div className="fig">2027</div>
              <div className="cap">CNSA 2.0 begins to apply</div>
              <p className="pqc-body" style={{ fontSize:'0.86rem' }}>
                The Commercial National Security Algorithm Suite 2.0 introduces quantum-resistant algorithms with a
                phased transition for US National Security Systems — including a requirement for relevant new
                deployments to support CNSA&nbsp;2.0 from January 2027, subject to the applicable profiles and exceptions.
              </p>
              <p className="pqc-small" style={{ margin:'10px 0 12px' }}>
                This applies to specific US national security systems — it is not a universal legal requirement for
                ordinary UK businesses. It is a signal of direction.
              </p>
              <SourceLink href="https://www.nsa.gov/Resources/CNSA-Suite/">NSA CNSA Suite</SourceLink>
            </div>
            <div className="pqc-signal">
              <div className="who">NIST — the standards body</div>
              <div className="fig">3</div>
              <div className="cap">post-quantum standards finalised</div>
              <div className="pqc-fips">
                <span><b>ML-KEM</b>FIPS 203 — key encapsulation &amp; establishment</span>
                <span><b>ML-DSA</b>FIPS 204 — digital signatures</span>
                <span><b>SLH-DSA</b>FIPS 205 — hash-based digital signatures</span>
              </div>
              <p className="pqc-small" style={{ marginBottom:'12px' }}>
                The US National Institute of Standards and Technology's standards are the foundation the transition
                is being built on.
              </p>
              <SourceLink href="https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards">NIST announcement</SourceLink>
            </div>
            <div className="pqc-signal">
              <div className="who">The technology industry, together</div>
              <div className="fig">8</div>
              <div className="cap">companies, one joint statement</div>
              <p className="pqc-body" style={{ fontSize:'0.86rem' }}>
                In December 2026, a joint cross-industry statement called on organisations to accelerate the
                transition to post-quantum cryptography — issued the same day that the NSA, CISA and the White
                House's cyber office disclosed that AI companies had reported discoveries affecting the security
                of some cryptography in use today. Officials stressed the discoveries do not present an immediate
                and widespread threat.
              </p>
              <div style={{ marginTop:'12px' }}>
                <SourceLink href="https://fortune.com/2026/12/03/amazon-apple-openai-anthropic-and-other-top-ai-and-tech-companies-urge-moving-to-stronger-encryption-as-soon-as-possible-in-rare-joint-statement/">Fortune report on the joint statement</SourceLink>
              </div>
            </div>
          </div>
          <div className="mq-outer pqc-mq" aria-label={`The companies involved: ${COMPANIES.join(', ')}`}>
            <div className="mq-inner" aria-hidden="true">
              {mq.map((w, i) => <span key={i} className="mq-word">{w}<span className="mq-sep"> ✦ </span></span>)}
            </div>
          </div>
          <p className="pqc-small" style={{ marginTop:'12px' }}>
            Named for factual reporting of the joint statement — no endorsement of, or affiliation with,
            AI Bridge Solutions is implied.
          </p>

          {/* Matthew Prince quote */}
          <figure className="pqc-quote reveal">
            <blockquote style={{ margin:0 }}>
              <span className="l1">“Do not ignore this.</span>
              <span className="l2 t-grad">Do not underestimate it.”</span>
            </blockquote>
            <figcaption style={{ marginTop:'22px', fontSize:'0.9rem', color:'var(--text-dim)', maxWidth:'760px', lineHeight:1.65 }}>
              — Matthew Prince, CEO of Cloudflare, warning that AI-driven mathematical discovery could change
              assumptions about the security of cryptographic systems.{' '}
              <SourceLink href="https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/">Fortune, December 2026</SourceLink>
            </figcaption>
            <p className="pqc-small" style={{ marginTop:'10px', maxWidth:'760px' }}>
              Context matters: AI has not broken RSA or ECC. The warning is about how quickly the assumptions
              underneath cryptography could evolve — and how slowly organisations migrate.
            </p>
          </figure>
        </div>

        {/* ── 4 · AI IN CYBERSECURITY ──────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker reveal">Two directions at once</div>
          <h2 className="pqc-h3 reveal">AI is changing the security landscape — <span className="t-grad">both ways</span></h2>
          <div className="pqc-ai reveal">
            <div className="pqc-ai-col">
              <h3>In the hands of defenders</h3>
              <ul>{DEFENDERS.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="pqc-orb" aria-hidden="true"><span>AI</span></div>
            <div className="pqc-ai-col r">
              <h3>In the hands of attackers</h3>
              <ul>{ATTACKERS.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
          <p className="pqc-body reveal" style={{ maxWidth:'820px', marginTop:'34px' }}>
            AI does not automatically break encryption. The concern is that increasingly capable AI may accelerate
            vulnerability discovery and mathematical research — while quantum computing presents a separate,
            long-term challenge to particular cryptographic systems. Both trends point the same way: security
            architecture cannot stand still.
          </p>
        </div>

        {/* ── 5 · WHAT PQC DOES ────────────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker reveal">The response</div>
          <h2 className="pqc-h3 reveal">POST-QUANTUM CRYPTOGRAPHY: <span className="t-grad">SECURITY DESIGNED FOR WHAT COMES NEXT</span></h2>
          <p className="pqc-body reveal" style={{ maxWidth:'820px' }}>
            Post-quantum cryptography uses mathematical algorithms designed to resist attacks from both conventional
            computers and sufficiently capable future quantum computers. It runs on today's hardware — no quantum
            computer required — and it is one important layer in a wider security architecture, not a replacement
            for everything else.
          </p>
          <div className="pqc-hs reveal" role="img" aria-label="Diagram: an application and a cloud service agree encryption keys. Today this uses RSA or ECC key exchange; with post-quantum cryptography it uses ML-KEM key establishment, designed to resist both conventional and quantum attack">
            <div className="pqc-end"><div className="pqc-hv-ico"><Laptop size={28} /></div>Your application</div>
            <div>
              <div className="pqc-lane"><div className="name"><span><b>Today</b> · RSA / ECC key exchange</span><span>Secure against conventional computers</span></div><div className="track"><i /></div></div>
              <div className="pqc-lane new"><div className="name"><span><b>Post-quantum</b> · ML-KEM key establishment</span><span>Designed to resist conventional and quantum attack</span></div><div className="track"><i /></div></div>
            </div>
            <div className="pqc-end"><div className="pqc-hv-ico"><Server size={28} /></div>Cloud service</div>
          </div>
          <div className="pqc-rows reveal">
            {PQC_PARTS.map(([t, d], i) => (
              <div key={t} className="pqc-rowi">
                <span className="n">0{i + 1}</span>
                <h3 className="t" style={{ margin:0 }}>{t}</h3>
                <p className="d" style={{ margin:0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 6 · AI BRIDGE APPROACH ───────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker reveal">How we build</div>
          <h2 className="pqc-h3 reveal">SECURITY ISN'T AN AFTERTHOUGHT.{' '}<br /><span className="t-grad">IT'S PART OF THE ENGINEERING.</span></h2>
          <p className="pqc-body reveal" style={{ maxWidth:'820px', marginBottom:'10px' }}>
            At AI Bridge Solutions, we believe security needs to be considered from the beginning of application
            and platform development. As technology evolves, so must the way businesses protect their information,
            their customers and the systems they rely on.
          </p>
          <p className="pqc-body reveal" style={{ maxWidth:'820px' }}>
            Our approach combines modern cloud infrastructure, encryption, controlled access, identity verification
            and multi-factor authentication to help build secure, reliable applications and automation platforms —
            and we design with the post-quantum transition and evolving security standards in mind.
          </p>
          <div className="pqc-layers reveal">
            <svg className="pqc-rings" viewBox="0 0 400 400" role="img" aria-label="Diagram: five layers of security surrounding your data">
              <defs>
                <radialGradient id="pqcCore" cx="40%" cy="35%" r="70%"><stop offset="0%" stopColor="#E0F4FF" /><stop offset="100%" stopColor="#0EA5E9" /></radialGradient>
              </defs>
              {RING_R.map((r, i) => <circle key={r} className={`pqc-ring${layer === i ? ' on' : ''}`} cx="200" cy="200" r={r} />)}
              <circle cx="200" cy="200" r="34" fill="url(#pqcCore)" style={{ filter:'drop-shadow(0 0 22px rgba(14,165,233,0.9))' }} />
              <text x="200" y="197" textAnchor="middle" fontSize="11" fontWeight="800" fill="#06163a" letterSpacing="1">YOUR</text>
              <text x="200" y="211" textAnchor="middle" fontSize="11" fontWeight="800" fill="#06163a" letterSpacing="1">DATA</text>
              {RING_R.map((r, i) => {
                const a = (-90 + i * 52) * Math.PI / 180, x = 200 + r * Math.cos(a), y = 200 + r * Math.sin(a)
                return (
                  <g key={`m${r}`}>
                    <circle cx={x} cy={y} r="11" fill={layer === i ? '#0EA5E9' : '#1F3860'} stroke={layer === i ? '#E0F4FF' : 'rgba(224,244,255,0.4)'} strokeWidth="1.5" />
                    <text x={x} y={y + 3.6} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{i + 1}</text>
                  </g>
                )
              })}
            </svg>
            <div style={{ borderTop:'1px solid var(--border)' }}>
              {LAYERS.map(([t, d], i) => (
                <button key={t} type="button" className={`pqc-layer${layer === i ? ' on' : ''}`} aria-expanded={layer === i}
                  onMouseEnter={() => setLayer(i)} onFocus={() => setLayer(i)} onClick={() => setLayer(i)}>
                  <span className="t"><i>0{i + 1}</i>{t}</span>
                  <span className="d" style={{ display:'block' }}>{d}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="pqc-small reveal" style={{ marginTop:'24px', maxWidth:'860px' }}>
            A note on precision: multi-factor authentication and post-quantum cryptography address different risks —
            MFA proves <em>who you are</em>, PQC protects <em>how data is encrypted</em> — and the two complement one
            another rather than overlap.{' '}
            <SourceLink href="https://aws.amazon.com/security/post-quantum-cryptography/">AWS post-quantum cryptography</SourceLink>
          </p>
        </div>

        {/* ── 7 · CTA ──────────────────────────────────── */}
        <div className="pqc-cta reveal">
          <h2 className="pqc-h3" style={{ fontSize:'clamp(1.7rem,4vw,3.4rem)', margin:'0 auto 20px', maxWidth:'980px' }}>
            IS YOUR BUSINESS PREPARED FOR THE NEXT <span className="t-grad">GENERATION OF DIGITAL SECURITY?</span>
          </h2>
          <p className="pqc-lead" style={{ margin:'0 auto 34px', maxWidth:'680px' }}>
            Whether you're developing a new application, automating business processes or reviewing the technology
            protecting your organisation — security needs to evolve alongside innovation. AI Bridge Solutions helps
            businesses design and build modern applications and automation solutions with security, scalability and
            future technology developments in mind.
          </p>
          <p className="pqc-lead" style={{ margin:'0 auto 34px', maxWidth:'680px', color:'var(--text)' }}>
            <strong>Quantum-readiness check for UK businesses:</strong> we map which of your systems rely on
            RSA and ECC encryption and give you a plain-English, prioritised plan aligned to the NCSC 2028,
            2031 and 2035 migration milestones.
          </p>
          <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/contact" className="btn btn-fill" data-conversion="cta-consultation-pqc">
              <span>{PRIMARY_CTA}</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/services/cybersecurity" className="btn btn-line">
              <span>See security options</span>
            </Link>
          </div>
          <p className="pqc-small" style={{ marginTop:'16px' }}>{CTA_NOTE}</p>
        </div>

      </div>
    </section>
  )
}
