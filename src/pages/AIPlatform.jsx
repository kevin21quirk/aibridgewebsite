import { ArrowRight, ExternalLink, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

const PLATFORM_URL = 'https://aibridgeoperations.vercel.app/'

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
