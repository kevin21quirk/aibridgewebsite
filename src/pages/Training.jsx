import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const COURSES = [
  { n: '01', title: 'AI Foundations for Business Leaders', tag: 'Beginner · 2 Days · Online / In-Person', desc: 'Understand how AI works, where it creates value, and how to build an AI-ready organisation — no technical background required.', modules: ['Introduction to AI & ML', 'AI Use Cases by Industry', 'Building an AI Strategy', 'ROI & Risk Assessment'], price: 'From £495' },
  { n: '02', title: 'AI-Powered Workflow Automation', tag: 'Intermediate · 3 Days · Online / In-Person', desc: 'Learn to design, implement and manage automated business workflows using cutting-edge AI tools and platforms.', modules: ['Process Analysis & Mapping', 'RPA Tools & Platforms', 'AI Decision Engines', 'Deployment & Monitoring'], price: 'From £795' },
  { n: '03', title: 'Data Analytics & AI Insights', tag: 'Intermediate · 3 Days · Online / In-Person', desc: 'Master data-driven decision making using AI analytics tools, from dashboard creation to predictive modelling.', modules: ['Data Literacy Essentials', 'AI Analytics Platforms', 'Predictive Modelling', 'Presenting Insights'], price: 'From £795' },
  { n: '04', title: 'AI Cybersecurity & Risk Management', tag: 'Advanced · 4 Days · In-Person', desc: 'Equip your security teams with AI-powered threat detection, response frameworks and compliance best practices.', modules: ['Threat Landscape & AI', 'AI Detection Systems', 'Incident Response', 'Compliance & Governance'], price: 'From £1,195' },
  { n: '05', title: 'Machine Learning for Developers', tag: 'Advanced · 5 Days · Online', desc: 'Hands-on ML training covering model selection, training, evaluation and deployment in production environments.', modules: ['Python for ML', 'Supervised & Unsupervised Learning', 'Neural Networks & Deep Learning', 'MLOps & Deployment'], price: 'From £1,495' },
  { n: '06', title: 'AI Leadership & Digital Transformation', tag: 'Executive · 1 Day · In-Person / Virtual', desc: 'Designed for C-suite executives — navigate AI-driven transformation, governance, ethics and competitive strategy.', modules: ['AI Governance & Ethics', 'Digital Transformation Strategy', 'Managing AI Teams', 'Competitive AI Advantage'], price: 'From £995' },
]

const FORMATS = [
  { title: 'Online Learning', desc: 'Self-paced modules accessible 24/7 with live Q&A sessions and community access.' },
  { title: 'In-Person Workshops', desc: 'Immersive group training at our Northamptonshire HQ or your premises nationwide.' },
  { title: 'Live Virtual Classes', desc: 'Real-time instruction with our expert trainers via video conference, interactive and engaging.' },
  { title: 'Bespoke Corporate', desc: "Fully tailored programmes designed around your team's specific roles and objectives." },
]

const tag = { fontSize: '0.65rem', color: 'var(--violet)', fontFamily: 'var(--mono)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px', display: 'block' }
const pill = { fontSize: '0.7rem', padding: '4px 10px', border: '1px solid var(--border)', borderRadius: '4px', color: 'var(--text-dim)', fontFamily: 'var(--mono)' }

export default function Training() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section style={{ minHeight: '65vh', display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--section)', background: 'var(--bg)', paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
        <img src="/lightbulb.webp" alt="" aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', opacity: 0.52, pointerEvents: 'none', filter: 'saturate(0.75) brightness(0.65)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(26,47,80,0.9) 30%, rgba(26,47,80,0.5) 58%, rgba(26,47,80,0.12) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,47,80,0.95) 0%, transparent 45%)' }} />
        <div className="c" style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '32px' }}>AI Training Academy</div>
          <h1 className="disp" style={{ marginBottom: '36px' }}>
            <span className="t-outline" style={{ display: 'block' }}>UPSKILL YOUR</span>
            <span style={{ display: 'block', color: 'var(--text)' }}>TEAM WITH</span>
            <span className="t-grad" style={{ display: 'block' }}>AI EXPERTISE.</span>
          </h1>
          <p className="lead" style={{ maxWidth: '540px', marginBottom: '40px' }}>
            From executive briefings to hands-on developer bootcamps, our AI training programmes equip every level of your organisation to thrive in the age of AI.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-fill"><span>Enquire about training</span><ArrowRight size={16} /></Link>
            <a href="#courses" className="btn btn-line"><span>Browse courses</span></a>
          </div>
        </div>
      </section>

      {/* ─── COURSES ─── */}
      <section id="courses" style={{ paddingBottom: 'var(--section)', background: 'var(--bg)' }}>
        <div className="c">
          <div className="label" style={{ marginBottom: '48px' }}>Course Catalogue</div>
          <div style={{ borderTop: '1px solid var(--border)' }}>
            {COURSES.map(({ n, title, tag: t, desc, modules, price }) => (
              <div key={n} className="course-row" style={{ padding: '36px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="course-row-num" style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--mono)', letterSpacing: '0.15em', paddingTop: '4px' }}>{n}</div>
                <div>
                  <span style={tag}>{t}</span>
                  <h3 className="h3" style={{ marginBottom: '12px' }}>{title}</h3>
                  <p className="lead" style={{ fontSize: '0.88rem', marginBottom: '16px' }}>{desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {modules.map((m) => <span key={m} style={pill}>{m}</span>)}
                  </div>
                </div>
                <div className="course-row-price" style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{price}</div>
                  <Link to="/contact" className="btn btn-fill" style={{ fontSize: '0.78rem', padding: '10px 18px' }}>
                    <span>Enquire</span><ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FORMATS ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg-2)' }}>
        <div className="c">
          <div style={{ marginBottom: '60px' }}>
            <div className="label" style={{ marginBottom: '16px' }}>Delivery Options</div>
            <h2 className="h1">Training Your Way</h2>
          </div>
          <div className="training-formats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)' }}>
            {FORMATS.map(({ title, desc }) => (
              <div key={title} style={{ background: 'var(--bg-2)', padding: '48px 40px' }}>
                <h3 className="h3" style={{ marginBottom: '14px' }}>{title}</h3>
                <p className="lead" style={{ fontSize: '0.9rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ paddingTop: 'var(--section)', paddingBottom: 'var(--section)', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="c">
          <div style={{ maxWidth: '680px' }}>
            <div className="label" style={{ marginBottom: '24px' }}>Get Started</div>
            <h2 className="h1" style={{ marginBottom: '28px' }}>Ready to Become AI-Powered?</h2>
            <p className="lead" style={{ marginBottom: '40px' }}>
              Contact us to discuss group bookings, bespoke corporate programmes or individual course enrolment. We'll tailor a programme to your team.
            </p>
            <Link to="/contact" className="btn btn-fill"><span>Book training now</span><ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
