import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, KeyRound, Lock, Fingerprint, Cloud, CreditCard, Brain, AlertTriangle, ExternalLink } from 'lucide-react'

/* ── Lattice canvas — a quiet cryptographic mesh behind the section header ── */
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
        ctx.fillStyle = 'rgba(0,255,163,0.35)'; ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />
}

const mono = { fontFamily: 'var(--mono)' }

function SourceLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pqc-src">
      {children} <ExternalLink size={11} style={{ display:'inline', verticalAlign:'-1px' }} />
    </a>
  )
}

function Card({ icon, title, children, accent = 'var(--violet)' }) {
  return (
    <div className="pqc-card">
      <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px' }}>
        <span style={{ display:'inline-flex', padding:'9px', borderRadius:'10px', background:'rgba(14,165,233,0.09)', border:'1px solid rgba(14,165,233,0.25)', color:accent }}>
          {icon}
        </span>
        <h3 style={{ fontSize:'1.02rem', fontWeight:800, letterSpacing:'-0.01em', color:'var(--text)', margin:0 }}>{title}</h3>
      </div>
      <div style={{ fontSize:'0.9rem', lineHeight:1.65, color:'var(--text-dim)' }}>{children}</div>
    </div>
  )
}

export default function PqcSection() {
  return (
    <section id="post-quantum-security" style={{ position:'relative', zIndex:1, overflow:'hidden', background:'linear-gradient(180deg, #02060f 0%, #051126 30%, #071a38 55%, #051126 80%, #02060f 100%)', borderTop:'1px solid rgba(14,165,233,0.22)', borderBottom:'1px solid rgba(14,165,233,0.22)' }}>
      <style>{`
        .pqc-wrap { position:relative; z-index:1; max-width:1380px; margin:0 auto; padding:clamp(70px,9vw,120px) clamp(24px,6vw,96px); }
        .pqc-h2 { font-size:clamp(1.9rem,4.4vw,3.4rem); font-weight:900; letter-spacing:-0.03em; line-height:1.05; color:var(--text); margin:0 0 18px; }
        .pqc-h3band { font-size:clamp(1.25rem,2.4vw,1.8rem); font-weight:900; letter-spacing:-0.02em; color:var(--text); margin:0 0 10px; }
        .pqc-kicker { font-size:0.68rem; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:#00ffa3; margin-bottom:20px; display:flex; align-items:center; gap:10px; }
        .pqc-kicker::before { content:''; width:34px; height:1px; background:#00ffa3; display:inline-block; }
        .pqc-lead { font-size:clamp(1rem,1.6vw,1.2rem); line-height:1.7; color:var(--text-dim); max-width:760px; }
        .pqc-body { font-size:0.92rem; line-height:1.7; color:var(--text-dim); }
        .pqc-card { background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.1); border-radius:16px; padding:26px; backdrop-filter:blur(4px); }
        .pqc-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:22px; }
        .pqc-grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
        .pqc-grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
        .pqc-band { margin-top:clamp(56px,7vw,88px); }
        .pqc-timeline { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:22px; }
        .pqc-tl { position:relative; padding:18px 20px 20px; border-top:2px solid rgba(14,165,233,0.4); background:rgba(14,165,233,0.04); }
        .pqc-tl + .pqc-tl { border-left:1px solid rgba(255,255,255,0.08); }
        .pqc-tl .yr { font-size:1.7rem; font-weight:900; letter-spacing:-0.03em; color:#38bdf8; font-family:var(--mono); }
        .pqc-chip { display:inline-flex; align-items:center; padding:7px 14px; border-radius:999px; border:1px solid rgba(255,255,255,0.14); background:rgba(255,255,255,0.04); font-size:0.8rem; font-weight:600; color:var(--text-dim); letter-spacing:0.02em; }
        .pqc-src { display:inline-flex; align-items:center; gap:4px; font-size:0.72rem; font-weight:600; letter-spacing:0.05em; color:#38bdf8; text-decoration:none; border-bottom:1px dotted rgba(56,189,248,0.5); margin-top:12px; }
        .pqc-src:hover { color:#7dd3fc; }
        .pqc-quote { position:relative; border-left:3px solid #00ffa3; padding:6px 0 6px 26px; margin:26px 0 8px; }
        .pqc-quote q { font-size:clamp(1.25rem,2.6vw,1.9rem); font-weight:800; letter-spacing:-0.02em; line-height:1.25; color:var(--text); quotes:'\\201C' '\\201D'; display:block; }
        .pqc-list { list-style:none; padding:0; margin:0; display:grid; gap:8px; }
        .pqc-list li { display:flex; gap:10px; align-items:flex-start; font-size:0.88rem; line-height:1.55; color:var(--text-dim); }
        .pqc-list li::before { content:''; flex:none; width:5px; height:5px; border-radius:50%; background:#00ffa3; margin-top:8px; }
        .pqc-vs { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
        .pqc-cta { margin-top:clamp(60px,8vw,96px); border-radius:22px; padding:clamp(36px,5vw,64px); text-align:center; background:radial-gradient(ellipse at 50% 0%, rgba(14,165,233,0.16) 0%, rgba(14,165,233,0.05) 45%, transparent 75%), rgba(255,255,255,0.03); border:1px solid rgba(14,165,233,0.28); }
        .pqc-fact { display:inline-block; font-size:0.72rem; font-weight:600; letter-spacing:0.04em; color:var(--text-dimmer); background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.09); border-radius:8px; padding:8px 12px; margin-top:14px; line-height:1.5; }
        @media (max-width: 1024px) {
          .pqc-grid4 { grid-template-columns:1fr 1fr; }
          .pqc-grid3 { grid-template-columns:1fr; }
        }
        @media (max-width: 820px) {
          .pqc-grid2, .pqc-vs { grid-template-columns:1fr; }
          .pqc-timeline { grid-template-columns:1fr; }
          .pqc-tl + .pqc-tl { border-left:none; border-top:1px solid rgba(255,255,255,0.08); }
        }
        @media (max-width: 560px) {
          .pqc-grid4 { grid-template-columns:1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pqc-wrap * { animation:none !important; transition:none !important; }
        }
      `}</style>

      <LatticeCanvas />
      {/* top glow accent */}
      <div aria-hidden="true" style={{ position:'absolute', top:0, left:'10%', right:'10%', height:'1px', background:'linear-gradient(90deg, transparent, rgba(0,255,163,0.6), rgba(14,165,233,0.8), transparent)', zIndex:1 }} />

      <div className="pqc-wrap">

        {/* ── 1 · INTRODUCTION ─────────────────────────── */}
        <div className="pqc-kicker">Cybersecurity · Post-Quantum Era</div>
        <h2 className="pqc-h2">
          THE NEXT EVOLUTION OF<br />
          <span style={{ background:'linear-gradient(90deg,#38bdf8,#00ffa3)', WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent' }}>DIGITAL SECURITY</span>
        </h2>
        <p style={{ fontSize:'clamp(1.15rem,2vw,1.5rem)', fontWeight:700, color:'var(--text)', marginBottom:'18px', letterSpacing:'-0.01em' }}>
          Is your business ready for the post-quantum era?
        </p>
        <p className="pqc-lead">
          The technology protecting information across the internet is evolving. Quantum computing, advances in
          AI-assisted research and changing cybersecurity requirements are accelerating the need to rethink how
          sensitive information is protected — and the organisations that plan ahead will be the ones that stay secure.
        </p>

        {/* Promotional video — the centrepiece of the section */}
        <div style={{ marginTop:'36px', position:'relative', borderRadius:'20px', overflow:'hidden', border:'1px solid rgba(14,165,233,0.35)', boxShadow:'0 0 60px rgba(14,165,233,0.15), 0 24px 60px rgba(0,0,0,0.5)', maxWidth:'980px' }}>
          <video
            src="/ai_bridge_post_quantum_promo.mp4?v=2"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="AI Bridge Solutions video: why RSA and ECC encryption must evolve, the NIST post-quantum standards, and the five-step migration workflow from today's cryptography to post-quantum cryptography alongside the NCSC 2028, 2031 and 2035 milestones"
            style={{ display:'block', width:'100%', height:'auto', background:'#02060f' }}
          />
        </div>

        {/* ── 2 · WHY ENCRYPTION MUST EVOLVE ───────────── */}
        <div className="pqc-band pqc-grid2" style={{ alignItems:'start' }}>
          <div>
            <h3 className="pqc-h3band">Why today's encryption needs to evolve</h3>
            <p className="pqc-body" style={{ marginBottom:'14px' }}>
              Much of today's public-key cryptography — the machinery behind secure websites, banking, digital
              signatures and secure key exchange — relies on mathematical problems that conventional computers
              cannot practically solve. <strong style={{ color:'var(--text)' }}>RSA</strong> depends on the difficulty of factoring
              very large numbers; <strong style={{ color:'var(--text)' }}>Elliptic Curve Cryptography (ECC)</strong> depends on the
              difficulty of discrete logarithm problems.
            </p>
            <p className="pqc-body">
              A sufficiently capable, fault-tolerant quantum computer — running algorithms already described in
              published research — could undermine both. That machine does not exist today. But security migration
              takes years, and the planning has to happen before the capability arrives, not after.
            </p>
            <div className="pqc-fact" role="note">
              Precisely today: conventional computers cannot practically break properly implemented RSA and ECC at
              the scales protecting modern internet services — and publicly known quantum computers cannot break
              ordinary banking encryption at practical scale either. The concern is future capability, and the need
              to migrate in good time.
            </div>
          </div>
          <div className="pqc-card" style={{ borderColor:'rgba(255,120,80,0.3)', background:'rgba(255,90,40,0.04)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px' }}>
              <span style={{ display:'inline-flex', padding:'9px', borderRadius:'10px', background:'rgba(255,100,60,0.1)', border:'1px solid rgba(255,100,60,0.3)', color:'#ff8a5c' }}>
                <AlertTriangle size={18} />
              </span>
              <h3 style={{ fontSize:'1.02rem', fontWeight:800, color:'var(--text)', margin:0 }}>"Harvest now, decrypt later"</h3>
            </div>
            <p className="pqc-body" style={{ marginBottom:'14px' }}>
              Attackers may collect encrypted information today and store it, in the hope that future technological
              advances will allow them to decrypt it. For information that must stay confidential for many years,
              the exposure window has already opened:
            </p>
            <ul className="pqc-list">
              <li>Personal and customer information</li>
              <li>Financial and commercial records</li>
              <li>Healthcare information</li>
              <li>Government and critical infrastructure data</li>
              <li>Intellectual property</li>
              <li>Sensitive business communications</li>
            </ul>
            <p style={{ fontSize:'0.75rem', color:'var(--text-dimmer)', marginTop:'14px', lineHeight:1.55 }}>
              This is a recognised long-term security concern — not evidence that encrypted information is
              currently being decrypted.
            </p>
          </div>
        </div>

        {/* ── 3 · WHO IS RAISING THE CONCERN ───────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker">Not speculation — published policy</div>
          <h3 className="pqc-h3band">The organisations setting the direction</h3>
          <p className="pqc-body" style={{ maxWidth:'820px', marginBottom:'26px' }}>
            This is not a prediction from individual technology commentators. Government security agencies,
            standards bodies and the largest technology companies in the world are all formally preparing for
            the same transition.
          </p>

          <div className="pqc-grid3" style={{ alignItems:'stretch' }}>
            {/* NCSC */}
            <div className="pqc-card" style={{ gridColumn:'1 / -1' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'8px' }}>
                <h4 style={{ fontSize:'1.05rem', fontWeight:800, color:'var(--text)', margin:0 }}>UK National Cyber Security Centre (NCSC)</h4>
                <SourceLink href="https://www.ncsc.gov.uk/guidance/pqc-migration-timelines">NCSC migration timelines</SourceLink>
              </div>
              <p className="pqc-body" style={{ margin:'12px 0 4px' }}>
                The NCSC — the UK government's technical authority on cybersecurity — has published a formal
                post-quantum cryptography migration roadmap with three milestones:
              </p>
              <div className="pqc-timeline">
                <div className="pqc-tl">
                  <div className="yr">2028</div>
                  <p style={{ fontSize:'0.84rem', lineHeight:1.6, color:'var(--text-dim)', margin:'8px 0 0' }}>
                    Complete cryptographic discovery and assessment — understand which systems depend on
                    vulnerable cryptography and produce an initial migration plan.
                  </p>
                </div>
                <div className="pqc-tl">
                  <div className="yr">2031</div>
                  <p style={{ fontSize:'0.84rem', lineHeight:1.6, color:'var(--text-dim)', margin:'8px 0 0' }}>
                    Complete the highest-priority migration activities and refine the plan for full migration.
                  </p>
                </div>
                <div className="pqc-tl">
                  <div className="yr">2035</div>
                  <p style={{ fontSize:'0.84rem', lineHeight:1.6, color:'var(--text-dim)', margin:'8px 0 0' }}>
                    Complete migration to post-quantum cryptography across systems, services and products.
                  </p>
                </div>
              </div>
              <p style={{ fontSize:'0.78rem', color:'var(--text-dimmer)', marginTop:'16px', lineHeight:1.6 }}>
                These are migration targets and planning milestones — not dates on which current encryption suddenly
                stops working. The NCSC has also stated that recent theoretical research into lattice cryptography does
                not represent a practical threat to the standardised ML-KEM and ML-DSA algorithms, and its recommendation
                to continue PQC migration is unchanged.{' '}
                <SourceLink href="https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research">NCSC statement</SourceLink>
              </p>
            </div>

            {/* NSA */}
            <div className="pqc-card">
              <h4 style={{ fontSize:'1.0rem', fontWeight:800, color:'var(--text)', margin:'0 0 10px' }}>US National Security Agency (NSA)</h4>
              <p className="pqc-body">
                The NSA's <strong style={{ color:'var(--text)' }}>Commercial National Security Algorithm Suite 2.0 (CNSA&nbsp;2.0)</strong> introduces
                quantum-resistant algorithms with a phased transition for US National Security Systems — including a requirement
                for relevant new deployments to support CNSA&nbsp;2.0 from January 2027, subject to the applicable profiles
                and exceptions.
              </p>
              <p style={{ fontSize:'0.75rem', color:'var(--text-dimmer)', marginTop:'10px', lineHeight:1.55 }}>
                This applies to specific US national security systems — it is not a universal legal requirement for
                ordinary UK businesses. It is a signal of direction.
              </p>
              <SourceLink href="https://www.nsa.gov/Resources/CNSA-Suite/">NSA CNSA Suite</SourceLink>
            </div>

            {/* NIST */}
            <div className="pqc-card">
              <h4 style={{ fontSize:'1.0rem', fontWeight:800, color:'var(--text)', margin:'0 0 10px' }}>NIST — the standards body</h4>
              <p className="pqc-body" style={{ marginBottom:'12px' }}>
                The US National Institute of Standards and Technology has finalised the first post-quantum
                cryptographic standards — the foundation the transition is being built on:
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                {[
                  ['ML-KEM', 'FIPS 203 — key encapsulation & establishment'],
                  ['ML-DSA', 'FIPS 204 — digital signatures'],
                  ['SLH-DSA', 'FIPS 205 — hash-based digital signatures'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display:'flex', gap:'10px', alignItems:'baseline' }}>
                    <span style={{ ...mono, fontSize:'0.78rem', fontWeight:700, color:'#00ffa3', flex:'none' }}>{k}</span>
                    <span style={{ fontSize:'0.78rem', color:'var(--text-dim)' }}>{v}</span>
                  </div>
                ))}
              </div>
              <SourceLink href="https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards">NIST announcement</SourceLink>
            </div>

            {/* Industry coalition */}
            <div className="pqc-card">
              <h4 style={{ fontSize:'1.0rem', fontWeight:800, color:'var(--text)', margin:'0 0 10px' }}>The technology industry, together</h4>
              <p className="pqc-body" style={{ marginBottom:'14px' }}>
                In December 2026, a joint cross-industry statement called on organisations to accelerate the
                transition to post-quantum cryptography — issued the same day that the NSA, CISA and the White
                House's cyber office disclosed that AI companies had reported discoveries affecting the security
                of some cryptography in use today. Officials stressed the discoveries do not present an immediate
                and widespread threat. The companies involved:
              </p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
                {['Amazon','Anthropic','Apple','Cloudflare','Google','Microsoft','OpenAI','Oracle'].map(c => (
                  <span key={c} className="pqc-chip">{c}</span>
                ))}
              </div>
              <p style={{ fontSize:'0.78rem', color:'var(--text-dimmer)', marginTop:'12px', lineHeight:1.55 }}>
                Named for factual reporting of the joint statement — no endorsement of, or affiliation with,
                AI Bridge Solutions is implied.
              </p>
              <SourceLink href="https://fortune.com/2026/12/03/amazon-apple-openai-anthropic-and-other-top-ai-and-tech-companies-urge-moving-to-stronger-encryption-as-soon-as-possible-in-rare-joint-statement/">Fortune report on the joint statement</SourceLink>
            </div>
          </div>

          {/* Matthew Prince quote */}
          <div style={{ maxWidth:'860px', margin:'44px auto 0' }}>
            <div className="pqc-quote">
              <q>Do not ignore this. Do not underestimate it.</q>
              <footer style={{ marginTop:'12px', fontSize:'0.82rem', color:'var(--text-dimmer)' }}>
                — Matthew Prince, CEO of Cloudflare, warning that AI-driven mathematical discovery could change
                assumptions about the security of cryptographic systems.{' '}
                <SourceLink href="https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/">Fortune, December 2026</SourceLink>
              </footer>
            </div>
            <p style={{ fontSize:'0.78rem', color:'var(--text-dimmer)', lineHeight:1.55, paddingLeft:'26px' }}>
              Context matters: AI has not broken RSA or ECC. The warning is about how quickly the assumptions
              underneath cryptography could evolve — and how slowly organisations migrate.
            </p>
          </div>
        </div>

        {/* ── 4 · AI IN CYBERSECURITY ──────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker">Two directions at once</div>
          <h3 className="pqc-h3band">AI is changing the security landscape — both ways</h3>
          <div className="pqc-vs" style={{ marginTop:'20px' }}>
            <div className="pqc-card" style={{ borderColor:'rgba(0,255,163,0.25)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px', color:'#00ffa3' }}>
                <Shield size={17} />
                <strong style={{ fontSize:'0.95rem', color:'var(--text)' }}>In the hands of defenders</strong>
              </div>
              <ul className="pqc-list">
                <li>Identifying vulnerabilities before they are exploited</li>
                <li>Analysing code for weaknesses at scale</li>
                <li>Detecting suspicious activity in real time</li>
                <li>Improving the depth and coverage of security testing</li>
                <li>Accelerating cryptographic research</li>
              </ul>
            </div>
            <div className="pqc-card" style={{ borderColor:'rgba(255,120,80,0.25)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'12px', color:'#ff8a5c' }}>
                <Brain size={17} />
                <strong style={{ fontSize:'0.95rem', color:'var(--text)' }}>In the hands of attackers</strong>
              </div>
              <ul className="pqc-list">
                <li>Discovering vulnerabilities faster</li>
                <li>Automating reconnaissance against targets</li>
                <li>Developing more convincing phishing attacks</li>
                <li>Accelerating exploitation attempts</li>
                <li>Analysing large volumes of stolen or intercepted data</li>
              </ul>
            </div>
          </div>
          <p className="pqc-body" style={{ maxWidth:'820px', marginTop:'18px' }}>
            AI does not automatically break encryption. The concern is that increasingly capable AI may accelerate
            vulnerability discovery and mathematical research — while quantum computing presents a separate,
            long-term challenge to particular cryptographic systems. Both trends point the same way: security
            architecture cannot stand still.
          </p>
        </div>

        {/* ── 5 · WHAT PQC DOES ────────────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker">The response</div>
          <h3 className="pqc-h3band">POST-QUANTUM CRYPTOGRAPHY: SECURITY DESIGNED FOR WHAT COMES NEXT</h3>
          <p className="pqc-body" style={{ maxWidth:'820px', margin:'12px 0 24px' }}>
            Post-quantum cryptography uses mathematical algorithms designed to resist attacks from both conventional
            computers and sufficiently capable future quantum computers. It runs on today's hardware — no quantum
            computer required — and it is one important layer in a wider security architecture, not a replacement
            for everything else.
          </p>
          <div className="pqc-grid4">
            <Card icon={<KeyRound size={17} />} title="Quantum-resistant key establishment">
              New ways for two parties to agree encryption keys securely — the role RSA and ECC key exchange play
              today — built on mathematics believed hard for quantum and conventional machines alike.
            </Card>
            <Card icon={<Fingerprint size={17} />} title="Quantum-resistant digital signatures">
              Signatures that software, documents and identities can rely on long-term — the standards behind
              verified updates, credentials and trust chains of the future.
            </Card>
            <Card icon={<Lock size={17} />} title="Secure communication protocols">
              The secure connections behind websites, applications and cloud services are already beginning to
              support post-quantum algorithms — protection that arrives through well-engineered infrastructure.
            </Card>
            <Card icon={<Brain size={17} />} title="Cryptographic agility">
              The ability to replace or upgrade cryptographic algorithms without redesigning an entire application
              or infrastructure — arguably the most valuable design property a system can have today.
            </Card>
          </div>
        </div>

        {/* ── 6 · AI BRIDGE APPROACH ───────────────────── */}
        <div className="pqc-band">
          <div className="pqc-kicker">How we build</div>
          <h3 className="pqc-h3band">SECURITY ISN'T AN AFTERTHOUGHT. IT'S PART OF THE ENGINEERING.</h3>
          <p className="pqc-body" style={{ maxWidth:'820px', margin:'12px 0 8px' }}>
            At AI Bridge Solutions, we believe security needs to be considered from the beginning of application
            and platform development. As technology evolves, so must the way businesses protect their information,
            their customers and the systems they rely on.
          </p>
          <p className="pqc-body" style={{ maxWidth:'820px', marginBottom:'26px' }}>
            Our approach combines modern cloud infrastructure, encryption, controlled access, identity verification
            and multi-factor authentication to help build secure, reliable applications and automation platforms —
            and we design with the post-quantum transition and evolving security standards in mind.
          </p>
          <div className="pqc-grid4">
            <Card icon={<Lock size={17} />} title="Data protection">
              Protecting business information, customer records and sensitive application data through appropriate
              encryption and access controls — at rest and in transit.
            </Card>
            <Card icon={<Fingerprint size={17} />} title="Identity & access management">
              Ensuring users have appropriate access to systems and information, with permissions and authentication
              controls designed around their responsibilities.
            </Card>
            <Card icon={<KeyRound size={17} />} title="Multi-factor authentication">
              Strengthening account security with additional identity verification — authenticator apps, passkeys,
              hardware security keys, time-based one-time passwords and step-up authentication for sensitive
              operations, where supported by the application and authentication provider.
            </Card>
            <Card icon={<Cloud size={17} />} title="Cloud security & AWS">
              Amazon Web Services is actively developing and deploying post-quantum capabilities. We monitor
              developments in AWS post-quantum cryptography and assess how emerging capabilities can be
              incorporated into appropriate application and infrastructure designs.
            </Card>
          </div>
          <p style={{ fontSize:'0.78rem', color:'var(--text-dimmer)', marginTop:'14px', lineHeight:1.6, maxWidth:'820px' }}>
            A note on precision: multi-factor authentication and post-quantum cryptography address different risks —
            MFA proves <em>who you are</em>, PQC protects <em>how data is encrypted</em> — and the two complement one
            another rather than overlap.{' '}
            <SourceLink href="https://aws.amazon.com/security/post-quantum-cryptography/">AWS post-quantum cryptography</SourceLink>
          </p>

          <div className="pqc-card" style={{ marginTop:'22px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'12px' }}>
              <span style={{ display:'inline-flex', padding:'9px', borderRadius:'10px', background:'rgba(14,165,233,0.09)', border:'1px solid rgba(14,165,233,0.25)', color:'var(--violet)' }}>
                <CreditCard size={17} />
              </span>
              <h4 style={{ fontSize:'1.0rem', fontWeight:800, color:'var(--text)', margin:0 }}>Financial & payment security</h4>
            </div>
            <p className="pqc-body">
              Payment data needs particularly careful protection: secure payment integrations, encrypted
              communications, strong authentication, restricted access and secure handling of payment-related
              information. Where payment providers handle cardholder data, appropriate payment-provider security and
              PCI DSS requirements remain essential — post-quantum migration is part of the wider cryptographic
              transition, not a replacement for payment security standards.
            </p>
          </div>
        </div>

        {/* ── 7 · CTA ──────────────────────────────────── */}
        <div className="pqc-cta">
          <h3 style={{ fontSize:'clamp(1.4rem,3vw,2.2rem)', fontWeight:900, letterSpacing:'-0.02em', color:'var(--text)', margin:'0 0 16px', lineHeight:1.15 }}>
            IS YOUR BUSINESS PREPARED FOR THE NEXT<br className="pqc-cta-br" /> GENERATION OF DIGITAL SECURITY?
          </h3>
          <p style={{ fontSize:'1rem', lineHeight:1.7, color:'var(--text-dim)', maxWidth:'640px', margin:'0 auto 30px' }}>
            Whether you're developing a new application, automating business processes or reviewing the technology
            protecting your organisation — security needs to evolve alongside innovation. AI Bridge Solutions helps
            businesses design and build modern applications and automation solutions with security, scalability and
            future technology developments in mind.
          </p>
          <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/contact" className="btn btn-fill">
              <span>Discuss Your Project</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/ai-platform" className="btn btn-line">
              <span>Explore Our AI Platform</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}
