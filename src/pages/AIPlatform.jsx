import { useRef, useState } from 'react'
import { ArrowRight, ExternalLink, Check, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import AutomationPipelineVisual from '../components/AutomationPipelineVisual.jsx'

const PLATFORM_URL = 'https://aibridgeoperations.vercel.app/'

const DEMOS = [
  {
    id: 'automation',
    label: 'An automation, end to end',
    duration: '1:54',
    title: 'Watch a complete automation run',
    desc: 'One company name goes in. The agent researches it across the web, weighs the evidence and reaches a verdict — HOT — then acts on it: a briefing filed to the knowledge base, a branded PDF, outreach to the decision-maker that pauses for human approval before sending, and urgent follow-up tasks created for the team.',
    how: 'You write the objective once. The agent plans the steps, calls its tools in sequence and records everything it does.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn posts, end to end',
    duration: '1:09',
    title: 'Watch a LinkedIn video post publish itself',
    desc: 'One theme goes in. The agent writes the post in your voice, finds the product clip in the workspace files, uploads and attaches it — then stops. Nothing reaches LinkedIn until you tap approve. What lands on the feed is indistinguishable from hand-crafted, because the judgment was yours.',
    how: 'The connection is your own LinkedIn account, connected once in settings. Media uploads use LinkedIn\u2019s verified chunked pipeline; posting is approval-gated by the platform itself, not by instructions.',
  },
  {
    id: 'agent',
    label: 'Creating an agent',
    duration: '0:57',
    title: 'An agent built in under a minute',
    desc: 'Pick a role, write instructions in plain English, choose the tools it may use and attach the knowledge it should ground itself in — then run it. The same agent slots straight into your automations.',
    how: 'Agents are configured, not coded. If you can describe the job, you can build the agent.',
  },
  {
    id: 'knowledge',
    label: 'Knowledge base',
    duration: '0:55',
    title: 'Grounded in what your business knows',
    desc: 'Upload documents, briefings and reference material. Agents read your knowledge before they write — and what they produce is filed back, so the base compounds every time work runs.',
    how: 'Your documents are indexed into searchable knowledge. Sensitive collections can be isolated to specific agents only.',
  },
  {
    id: 'assistant',
    label: 'The assistant',
    duration: '0:51',
    title: 'Ask anything, ad hoc',
    desc: 'For the questions that don’t need a full agent — a conversational assistant with your knowledge and tools behind it. Ask, and it answers with the same grounding and accountability.',
    how: 'The assistant shares the platform’s tools and knowledge, so casual questions get the same rigour as automated work.',
  },
  {
    id: 'settings',
    label: 'Approvals & integrations',
    duration: '1:08',
    title: 'Control, tool by tool',
    desc: 'You decide what runs automatically and what waits for a human decision — sending a client-facing email can require approval while internal notes flow through. Then connect Slack and email in minutes, so agents deliver where your team already works.',
    how: 'Approval gates are set per tool, not per agent — one policy, enforced everywhere, and every decision is audit-logged.',
  },
]

const FEATURES = [
  { n: '01', title: 'AI Agents That Do the Work', tag: 'Agents', desc: 'Design agents with a role, instructions and a set of tools — then let them execute real operational work: researching prospects, drafting documents, sending emails, filing records and queuing their own follow-ups.' },
  { n: '02', title: 'Automations & Schedules', tag: 'Workflows', desc: 'Chain agents into multi-step automations and run them on demand or on a schedule. A pipeline of work that used to take your team hours runs itself — start to finish — while you get on with something else.' },
  { n: '03', title: 'Knowledge Base', tag: 'Knowledge', desc: 'Upload your documents, briefings and reference material. Agents ground their work in what you know rather than guessing — and write what they produce back into the base, so organisational knowledge compounds.' },
  { n: '04', title: 'Human Approvals', tag: 'Control', desc: 'You decide, tool by tool, what runs automatically and what pauses for a human decision. Sending a client-facing email can wait for your approval; internal notes need not. The agent works around your rules, never through them.' },
  { n: '05', title: 'Connected to Your Tools', tag: 'Integrations', desc: 'Slack, email and web research are built in, with more connections rolling out. Agents deliver where your team already works — branded PDF reports, inbox-ready emails, Slack messages and task queues.' },
  { n: '06', title: 'A Complete Audit Trail', tag: 'Oversight', desc: 'Every run is recorded end to end: what was asked, which tools were called, what each returned, what it cost and who approved what. When an agent acts for your business, you can always answer exactly why.' },
]

const STEPS = [
  { n: '1', title: 'Tell us about your operations', desc: 'Every business runs differently. We start with a conversation about the work that eats your team\u2019s time.' },
  { n: '2', title: 'We configure your workspace with you', desc: 'Agents, automations, knowledge base, integrations and approval rules — set up together, tuned to how you actually operate.' },
  { n: '3', title: 'Your team runs it — you stay in control', desc: 'Run automations on demand or on schedule. Approvals keep a human in the loop wherever you want one, and the audit trail keeps everything accountable.' },
]

export default function AIPlatform() {
  const [demoId, setDemoId] = useState('automation')
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef(null)
  const demo = DEMOS.find(d => d.id === demoId)
  const selectDemo = (id) => { setDemoId(id); setPlaying(false) }
  const startPlayback = () => { if (videoRef.current) { videoRef.current.play().catch(() => {}); setPlaying(true) } }
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/aibridgescreen.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.8) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 28%, rgba(26,47,80,0.5) 56%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>AI Bridge Operations Platform</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>REAL WORK.</span>
            <span style={{ display: 'block', color: 'var(--text)' }}>DONE BY AI.</span>
            <span className="t-grad" style={{ display: 'block' }}>YOUR RULES.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '560px', marginBottom: '16px' }}>
            AI Bridge Operations is a platform of AI agents that carry out operational work for your business — research, documents, emails, follow-ups — inside rules you set, with approvals where you want them and a record of everything.
          </p>
          <p className="lead" style={{ maxWidth: '560px', marginBottom: '40px', fontSize: '0.9rem' }}>
            Not a chatbot. Not another dashboard. A workforce that executes — and answers for what it did.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '8px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.35)', transition: 'transform .25s, box-shadow .25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(14,165,233,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.35)' }}
            >
              <span>Enquire about access</span><ArrowRight size={16} />
            </Link>
            <a href={PLATFORM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <span>Sign in</span><ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div style={{ marginBottom: '48px' }}>
            <div className="label">What the Platform Does</div>
          </div>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {FEATURES.map(({ n, title, tag, desc }) => (
              <div key={n} className="reveal ai-feat-row" style={{ padding: '32px 0', borderBottom: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '72px 260px 1fr', gap: '40px', alignItems: 'start' }}>
                <div className="ai-feat-row-num" style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.15em', paddingTop: '4px' }}>{n}</div>
                <div className="ai-feat-row-mid">
                  <div className="label" style={{ marginBottom: '10px', color: 'var(--mint)' }}>{tag}</div>
                  <h3 className="h3">{title}</h3>
                </div>
                <p className="lead" style={{ fontSize: '0.9rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW AN AUTOMATION WORKS — coded isometric visual ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 380px) 1fr', gap: 'clamp(24px, 5vw, 64px)', alignItems: 'center' }} className="ai-how-grid">
            <div>
              <div className="label" style={{ marginBottom: '20px' }}>How an automation works</div>
              <h2 className="h1" style={{ marginBottom: '18px', fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)' }}>
                One pipeline. <span className="t-grad">Every time.</span>
              </h2>
              <p className="lead" style={{ fontSize: '0.95rem', marginBottom: '18px' }}>
                Work arrives — a document, an email, a schedule firing. The AI agent does the work you would have done. Then everything stops: nothing leaves your business until a person approves it at the gate.
              </p>
              <p className="lead" style={{ fontSize: '0.95rem' }}>
                Approved work goes out into the world, and every outcome lands back where you can see it. That is the whole shape of every automation on the platform — the rest is detail.
              </p>
            </div>
            <div style={{ minWidth: 0 }}>
              <AutomationPipelineVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ─── DEMOS ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ marginBottom: '20px' }}>
            <div className="label">See It In Action</div>
          </div>
          <h2 className="h1" style={{ marginBottom: '16px' }}>
            Watch the platform <span className="t-grad">do the work.</span>
          </h2>
          <p className="lead" style={{ maxWidth: '620px', marginBottom: '36px' }}>
            Short screen recordings of the real platform — what happens, and how it happens — from a full automation run to the controls behind it.
          </p>

          {/* Demo selector */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
            {DEMOS.map((d) => (
              <button key={d.id} type="button" onClick={() => selectDemo(d.id)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '9px 16px', borderRadius: '999px', cursor: 'pointer',
                  border: demoId === d.id ? '1px solid var(--mint)' : '1px solid var(--border)',
                  background: demoId === d.id ? 'rgba(0,255,163,0.08)' : 'transparent',
                  color: demoId === d.id ? 'var(--mint)' : 'var(--text-dim)',
                  fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                  transition: 'all .2s',
                }}
              >
                <Play size={10} fill="currentColor" />
                {d.label}
                <span style={{ opacity: 0.55 }}>{d.duration}</span>
              </button>
            ))}
          </div>

          {/* Player */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <div style={{ position: 'absolute', inset: '-1px', borderRadius: '19px', background: 'linear-gradient(135deg, rgba(14,165,233,0.4) 0%, rgba(0,255,163,0.18) 60%, rgba(14,165,233,0.08) 100%)', zIndex: 0 }} />
            <div style={{ position: 'relative', zIndex: 1, borderRadius: '18px', overflow: 'hidden', background: '#050810' }}>
              <video
                key={demo.id}
                ref={videoRef}
                controls
                preload="metadata"
                poster={`/demos/${demo.id}-poster.jpg`}
                onPlay={() => setPlaying(true)}
                style={{ display: 'block', width: '100%', aspectRatio: '2 / 1', background: '#050810' }}
              >
                <source src={`/demos/${demo.id}.mp4`} type="video/mp4" />
              </video>
              {!playing && (
                <button type="button" onClick={startPlayback} aria-label={`Play demo: ${demo.label}`}
                  style={{ position: 'absolute', inset: 0, width: '100%', cursor: 'pointer', border: 'none', padding: 0, background: 'linear-gradient(to top, rgba(5,8,16,0.88) 0%, rgba(5,8,16,0.35) 45%, rgba(5,8,16,0.15) 100%)' }}
                >
                  {/* Demo title strip */}
                  <span style={{ position: 'absolute', left: '28px', bottom: '24px', right: '28px', textAlign: 'left', display: 'block' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mint)', marginBottom: '8px' }}>
                      <Play size={9} fill="currentColor" /> Demo · {demo.duration}
                    </span>
                    <span style={{ display: 'block', fontSize: 'clamp(1.1rem, 2.4vw, 1.7rem)', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1.15 }}>{demo.title}</span>
                  </span>
                  {/* Big central play button */}
                  <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -62%)', display: 'block' }}>
                    <span className="demo-play-btn" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      width: 'clamp(72px, 9vw, 104px)', height: 'clamp(72px, 9vw, 104px)', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                      boxShadow: '0 0 0 10px rgba(14,165,233,0.18), 0 0 60px rgba(14,165,233,0.55), 0 12px 40px rgba(0,0,0,0.5)',
                      transition: 'transform .25s',
                    }}>
                      <Play size={38} fill="#fff" color="#fff" style={{ marginLeft: '6px' }} />
                    </span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Caption — what and how */}
          <div className="grid-half" style={{ alignItems: 'start', gap: '48px' }}>
            <div>
              <div className="label" style={{ marginBottom: '12px', color: 'var(--mint)' }}>What you’re seeing</div>
              <h3 className="h3" style={{ marginBottom: '10px' }}>{demo.title}</h3>
              <p className="lead" style={{ fontSize: '0.9rem' }}>{demo.desc}</p>
            </div>
            <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '32px' }}>
              <div className="label" style={{ marginBottom: '12px' }}>How it happens</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>{demo.how}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECURITY ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div className="grid-half" style={{ alignItems: 'start' }}>
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Security &amp; Data Protection</div>
              <h2 className="h1" style={{ marginBottom: '16px' }}>
                Your data is yours.<br /><span className="t-grad">Engineered that way.</span>
              </h2>
              <p className="lead" style={{ marginBottom: '20px' }}>
                A platform that acts for your business must answer for itself. Security here is not a bolt-on feature — it is how the platform is built, from the database up.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {[
                { t: 'Encryption everywhere', d: 'All traffic is encrypted in transit over TLS, and data is encrypted at rest with AES-256 — the same standard used by banks and governments. Integration credentials (your Slack tokens, email sign-ins) are additionally sealed with AES-256-GCM before storage and are never written to logs.' },
                { t: 'Isolation enforced by the database itself', d: 'Every client’s data is separated by row-level security inside the database — not just by application code. Even if the application misbehaves, one workspace physically cannot read another’s rows.' },
                { t: 'Agents act inside walls you set', d: 'Agents can only use the tools you explicitly grant, sensitive actions pause for human approval, and outbound connections are locked down against misuse. Nothing reaches the open internet except what you have allowed.' },
                { t: 'A complete audit trail', d: 'Every run, tool call, approval and sign-in is recorded. You can answer — precisely, at any time — what the platform did, when, and on whose authority.' },
              ].map((item) => (
                <div key={item.t} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <Check size={14} style={{ color: 'var(--mint)', flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text)', fontWeight: 600, marginBottom: '3px' }}>{item.t}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', lineHeight: 1.65 }}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── GETTING STARTED ─── */}
      <section id="getting-started" style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div className="grid-half" style={{ alignItems: 'start' }}>

            {/* Left — pitch */}
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Getting Started</div>
              <h2 className="h1" style={{ marginBottom: '16px' }}>
                Set Up With You,<br /><span className="t-grad">Not Left to You.</span>
              </h2>
              <p className="lead" style={{ marginBottom: '36px' }}>
                The platform is powerful because it is shaped around how your business actually runs. That is why we onboard every client personally — your agents, your automations, your approval rules, working before we leave the room.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                {STEPS.map(({ n, title, desc }) => (
                  <div key={n} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid var(--mint)', color: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontFamily: 'var(--mono)', flexShrink: 0, marginTop: '2px' }}>{n}</div>
                    <div>
                      <div style={{ fontSize: '0.95rem', color: 'var(--text)', fontWeight: 600, marginBottom: '4px' }}>{title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/contact"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '8px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.35)' }}
                >
                  <span>Start the conversation</span><ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right — what's included card */}
            <div style={{ position: 'relative' }}>
              {/* Glow border */}
              <div style={{ position: 'absolute', inset: '-1px', borderRadius: '19px', background: 'linear-gradient(135deg, rgba(14,165,233,0.5) 0%, rgba(0,255,163,0.2) 60%, rgba(14,165,233,0.1) 100%)', zIndex: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, borderRadius: '18px', background: 'linear-gradient(150deg, rgba(10,18,40,0.98) 0%, rgba(7,14,32,0.98) 100%)', padding: '48px 44px' }}>
                {/* Top accent */}
                <div style={{ height: '2px', background: 'linear-gradient(90deg, #0EA5E9, #00FFA3)', borderRadius: '2px', marginBottom: '36px' }} />
                <div style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(14,165,233,0.8)', marginBottom: '16px' }}>AI Bridge Operations Platform</div>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1.2, marginBottom: '12px' }}>
                  One workspace.<br />Your whole operation.
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', marginBottom: '32px', lineHeight: 1.6 }}>
                  Every client workspace includes the full platform — no feature tiers, no locked-away essentials.
                </p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
                  {['Unlimited agents and automations', 'Knowledge base with document grounding', 'Slack, email and web research tools', 'Human approval gates on any action', 'Full audit trail on every run', 'Personal onboarding and setup'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <Check size={13} style={{ color: '#00FFA3', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '15px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.4)', transition: 'transform .25s, box-shadow .25s', boxSizing: 'border-box' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(14,165,233,0.55)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.4)' }}
                >
                  <span>Enquire about access</span><ArrowRight size={16} />
                </Link>
                <p style={{ textAlign: 'center', fontSize: '0.68rem', color: 'rgba(255,255,255,0.28)', fontFamily: 'var(--mono)', marginTop: '14px' }}>
                  Personal onboarding · No long-term contract
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ display: 'flex', gap: '80px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: '560px' }}>
              <div className="label" style={{ marginBottom: '24px' }}>Already have an account?</div>
              <h2 className="h1" style={{ marginBottom: '20px' }}>Access Your Platform</h2>
              <p className="lead" style={{ marginBottom: '0' }}>
                Head straight to AI Bridge Operations and put your workforce to work.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flexShrink: 0 }}>
              <a href={PLATFORM_URL} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', borderRadius: '8px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.35)' }}
              >
                <span>Go to platform</span><ExternalLink size={16} />
              </a>
              <Link to="/contact" className="btn btn-line" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none' }}>
                <span>Ask us a question</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
