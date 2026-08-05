import { ArrowRight, ExternalLink, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

const STRIPE_URL = 'https://buy.stripe.com/9B66oH7tH4hT0YXf387Re00?locale=en&__embed_source=buy_btn_1SRwRHDeFGQLvrYaTIDzV5ng'
const PLATFORM_URL = 'https://ai.aibridgesolutions.co.uk/'

const FEATURES = [
  { n: '01', title: 'AI Content Creation', tag: 'Copywriting', desc: 'Generate high-quality blog posts, social media captions, ad copy, email campaigns and more — in seconds, tailored to your brand voice.' },
  { n: '02', title: 'AI Image Generation', tag: 'Creative AI', desc: 'Create stunning, on-brand visuals for ads, social posts and marketing materials without needing a designer or stock library.' },
  { n: '03', title: 'Social Media AI', desc: 'Plan, draft and optimise your social media content across all channels. AI suggests the best posting times, hashtags and formats.', tag: 'Social' },
  { n: '04', title: 'SEO & Keyword Intelligence', tag: 'SEO', desc: 'AI-powered keyword research, meta description generation and content optimisation tools to help your business rank higher and reach more customers.' },
  { n: '05', title: 'Email Marketing AI', tag: 'Email', desc: 'Craft personalised, high-converting email sequences and newsletters. AI analyses performance and suggests improvements automatically.' },
  { n: '06', title: 'Performance Insights', tag: 'Analytics', desc: 'Understand what is working and what is not. Track your marketing performance across all AI tools in one clean, easy-to-read dashboard.' },
]

const INCLUDED = [
  'AI content writer (blog, social, ads, email)',
  'AI image generator for marketing assets',
  'SEO keyword research & meta generation',
  'Social media content planner',
  'Email campaign builder',
  'Performance analytics dashboard',
  'New tools added regularly',
  'Cancel any time — no long-term contract',
]

const dash = { color: 'var(--mint)', flexShrink: 0 }

export default function AIPlatform() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/personaiscreen.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.8) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 28%, rgba(26,47,80,0.5) 56%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>AI Bridge Marketing Platform</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>SMARTER</span>
            <span style={{ display: 'block', color: 'var(--text)' }}>MARKETING</span>
            <span className="t-grad" style={{ display: 'block' }}>POWERED BY AI.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '560px', marginBottom: '16px' }}>
            The AI Bridge Marketing Platform gives your business access to a suite of powerful AI marketing tools — all in one place, for just <strong style={{ color: 'var(--text)' }}>£30 per month</strong>.
          </p>
          <p className="lead" style={{ maxWidth: '560px', marginBottom: '40px', fontSize: '0.9rem' }}>
            Subscribe today and receive your login details by email. No technical knowledge required — just powerful marketing AI, ready to use immediately.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href={STRIPE_URL} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '8px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.35)', transition: 'transform .25s, box-shadow .25s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(14,165,233,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.35)' }}
            >
              <span>Subscribe — £30/month</span><ArrowRight size={16} />
            </a>
            <a href={PLATFORM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <span>Visit the platform</span><ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div style={{ marginBottom: '48px' }}>
            <div className="label">What's Included</div>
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

      {/* ─── PRICING ─── */}
      <section id="pricing" style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div className="grid-half" style={{ alignItems: 'start' }}>

            {/* Left — pitch */}
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Pricing</div>
              <h2 className="h1" style={{ marginBottom: '16px' }}>
                One Plan.<br /><span className="t-grad">Everything Included.</span>
              </h2>
              <p className="lead" style={{ marginBottom: '36px' }}>
                No tiers, no upsells, no surprises. For £30 a month you get the full AI Bridge Marketing Platform — every tool, every update, cancel any time.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
                {INCLUDED.map((item) => (
                  <div key={item} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <Check size={14} style={{ color: 'var(--mint)', flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a href={STRIPE_URL} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '8px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.35)' }}
                >
                  <span>Subscribe Now</span><ArrowRight size={16} />
                </a>
                <a href={PLATFORM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                  <span>Explore platform</span><ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Right — price card */}
            <div style={{ position: 'relative' }}>
              {/* Glow border */}
              <div style={{ position: 'absolute', inset: '-1px', borderRadius: '19px', background: 'linear-gradient(135deg, rgba(14,165,233,0.5) 0%, rgba(0,255,163,0.2) 60%, rgba(14,165,233,0.1) 100%)', zIndex: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, borderRadius: '18px', background: 'linear-gradient(150deg, rgba(10,18,40,0.98) 0%, rgba(7,14,32,0.98) 100%)', padding: '48px 44px' }}>
                {/* Top accent */}
                <div style={{ height: '2px', background: 'linear-gradient(90deg, #0EA5E9, #00FFA3)', borderRadius: '2px', marginBottom: '36px' }} />
                <div style={{ fontSize: '0.58rem', fontFamily: 'var(--mono)', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(14,165,233,0.8)', marginBottom: '16px' }}>AI Bridge Marketing Platform</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1 }}>£30</span>
                  <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.45)', fontWeight: 400 }}>/month</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', marginBottom: '32px', lineHeight: 1.6 }}>
                  Full access to all marketing AI tools. Cancel any time.
                </p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
                  {['AI Content Writer', 'AI Image Generator', 'SEO Intelligence', 'Social Media Planner', 'Email Campaign AI', 'Analytics Dashboard'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <Check size={13} style={{ color: '#00FFA3', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href={STRIPE_URL} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '15px 28px', borderRadius: '10px', background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.04em', textDecoration: 'none', boxShadow: '0 8px 28px rgba(14,165,233,0.4)', transition: 'transform .25s, box-shadow .25s', boxSizing: 'border-box' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(14,165,233,0.55)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(14,165,233,0.4)' }}
                >
                  <span>Subscribe Now — £30/month</span><ArrowRight size={16} />
                </a>
                <p style={{ textAlign: 'center', fontSize: '0.68rem', color: 'rgba(255,255,255,0.28)', fontFamily: 'var(--mono)', marginTop: '14px' }}>
                  Secure payment via Stripe · Login details sent by email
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
              <div className="label" style={{ marginBottom: '24px' }}>Already a subscriber?</div>
              <h2 className="h1" style={{ marginBottom: '20px' }}>Access Your Platform</h2>
              <p className="lead" style={{ marginBottom: '0' }}>
                Head straight to the AI Bridge Marketing Platform and start creating smarter marketing content today.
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
