import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const SERVICES = [
  { n: '01', slug: 'workflow-automation',   title: 'Workflow Automation',        tag: 'AI & RPA',       desc: 'Streamline operations with AI-driven workflow automation, enhancing efficiency and reducing manual tasks for better productivity across your entire organisation.', features: ['Process mapping & optimisation', 'RPA integration', 'AI decision engines', 'Real-time monitoring'] },
  { n: '02', slug: 'digital-marketing',      title: 'Digital Marketing',           tag: 'AI-Powered',     desc: 'Leverage AI tools to optimise marketing strategies, target audiences effectively, and drive higher engagement and conversion rates across all channels.', features: ['Predictive audience targeting', 'Content AI generation', 'Campaign optimisation', 'ROI analytics'] },
  { n: '03', slug: 'cybersecurity',          title: 'Cybersecurity',               tag: 'Real-Time',      desc: 'Protect your business with AI-enhanced cybersecurity measures that detect threats in real time and safeguard critical data to provide compliance and protection.', features: ['24/7 threat monitoring', 'AI anomaly detection', 'Compliance management', 'Incident response'] },
  { n: '04', slug: 'data-analytics',         title: 'Data Analytics',              tag: 'Insight Engine', desc: 'Utilise advanced AI analytics to gain valuable insights, enabling data-driven decision-making and improved outcomes for your business strategy.', features: ['Predictive modelling', 'Live dashboards', 'Data visualisation', 'Business intelligence'] },
  { n: '05', slug: 'custom-software',        title: 'Custom Software Development', tag: 'Full-Stack',     desc: 'Create tailored software solutions powered by AI to meet your unique business needs. From MVPs to enterprise-grade platforms, we build it right.', features: ['Full-stack development', 'AI/ML integration', 'API design', 'DevOps & CI/CD'] },
  { n: '06', slug: 'technology-consulting',  title: 'Technology Consulting',       tag: 'Strategic',      desc: 'Our technology consulting services empower your business with strategic insights and expert guidance for effective digital transformation.', features: ['AI strategy roadmaps', 'Digital transformation', 'Architecture design', 'Technology audits'] },
]

const EXTRA = [
  { title: 'Graphic Design', desc: 'Visually compelling, professional designs tailored to engage and inspire your audience.' },
  { title: 'Website Development', desc: 'Customised, user-friendly sites that enhance your online presence and drive engagement.' },
  { title: 'App Development', desc: 'Innovative applications that enhance customer engagement and drive business growth.' },
  { title: 'Cloud Services', desc: 'Scalable cloud solutions that enhance efficiency, security, and collaboration.' },
]

const PROCESS = [
  { n: '01', title: 'Discovery', desc: 'We analyse your business, goals, pain points and existing infrastructure.' },
  { n: '02', title: 'Strategy', desc: 'Craft a bespoke AI roadmap aligned with your objectives and budget.' },
  { n: '03', title: 'Build', desc: 'Our expert team designs, develops and rigorously tests your solution.' },
  { n: '04', title: 'Deploy', desc: 'Seamless implementation with minimal disruption to your operations.' },
  { n: '05', title: 'Optimise', desc: 'Continuous monitoring, refinement and support for lasting results.' },
]

const dash = { color: 'var(--violet)', flexShrink: 0, marginTop: '1px' }

export default function Services() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/aibridgescreen.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.8) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 28%, rgba(26,47,80,0.5) 56%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>Our Services</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>FUELLING BUSINESS</span>
            <span style={{ display: 'block', color: 'var(--text)' }}>WITH IMPACTFUL</span>
            <span className="t-grad" style={{ display: 'block' }}>AI IDEAS.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '540px' }}>
            Specialised AI solutions customised to address your specific business requirements, unlocking potential and fostering innovation at every level.
          </p>
        </div>
      </section>

      {/* ─── CORE SERVICES ─── */}
      <section style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '48px' }}>Core AI Services</div>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {SERVICES.map(({ n, slug, title, tag, desc, features }) => (
              <div key={n} style={{ padding: '36px 0', borderBottom: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '72px 1fr 220px', gap: '40px', alignItems: 'start' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.15em', paddingTop: '4px' }}>{n}</div>
                <div>
                  <div className="label" style={{ marginBottom: '12px', color: 'var(--violet)' }}>{tag}</div>
                  <Link to={`/services/${slug}`} style={{ textDecoration: 'none' }}>
                    <h3 className="h3" style={{ marginBottom: '12px', transition: 'color .2s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--violet)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = '' }}>{title}</h3>
                  </Link>
                  <p className="lead" style={{ fontSize: '0.9rem' }}>{desc}</p>
                </div>
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    {features.map((f) => (
                      <div key={f} style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span style={dash}>—</span>{f}
                      </div>
                    ))}
                  </div>
                  <Link to={`/services/${slug}`} className="btn btn-line" style={{ fontSize: '0.78rem', padding: '8px 16px' }}>
                    <span>Learn more</span><ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '24px' }}>Our Approach</div>
          <h2 className="h1" style={{ marginBottom: '60px' }}>How We Deliver Results</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1px', background: 'var(--border)' }}>
            {PROCESS.map(({ n, title, desc }) => (
              <div key={n} style={{ background: 'var(--bg-2)', padding: '36px 28px' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'rgba(14,165,233,0.15)', fontFamily: 'var(--mono)', marginBottom: '16px', letterSpacing: '-0.03em' }}>{n}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ADDITIONAL SERVICES ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '24px' }}>And More</div>
          <h2 className="h1" style={{ marginBottom: '60px' }}>Additional Capabilities</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)' }}>
            {EXTRA.map(({ title, desc }) => (
              <div key={title} style={{ background: 'var(--bg)', padding: '40px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ flexShrink: 0, width: '2px', height: '36px', background: 'var(--violet)', marginTop: '4px' }} />
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text)' }}>{title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <div className="label" style={{ marginBottom: '24px' }}>Get Started</div>
              <h2 className="h1" style={{ marginBottom: '28px' }}>Partner With Us for AI Infrastructure</h2>
              <p className="lead" style={{ marginBottom: '40px' }}>
                We bring expertise, innovation and dedication to every engagement — delivering reliable, scalable AI solutions tailored to your business.
              </p>
              <Link to="/contact" className="btn btn-fill"><span>Request a free consultation</span><ArrowRight size={16} /></Link>
            </div>
            <div style={{ paddingLeft: '40px', borderLeft: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.1em', marginBottom: '8px' }}>PHONE</div>
              <a href="tel:+447359969266" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', display: 'block', marginBottom: '28px' }}>+44 7359 969266</a>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.1em', marginBottom: '8px' }}>EMAIL</div>
              <a href="mailto:support@aibridgesolutions.co.uk" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text)', display: 'block' }}>support@aibridgesolutions.co.uk</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
