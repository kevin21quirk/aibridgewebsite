import { Link } from 'react-router-dom'

const LAST_UPDATED = '28 July 2025'
const COMPANY = 'AI Bridge Solutions Ltd'
const EMAIL = 'support@aibridgesolutions.co.uk'

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <h2 style={{ fontSize: 'clamp(1.05rem,2vw,1.25rem)', fontWeight: 700, color: '#fff', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>{title}</h2>
    <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.85 }}>{children}</div>
  </div>
)

export default function Privacy() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '100px' }}>
      {/* Hero */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: '48px', marginBottom: '64px' }}>
        <div className="c">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 16px', borderRadius: '24px', background: 'rgba(0,255,163,0.08)', border: '1px solid rgba(0,255,163,0.2)', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--mint)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Legal</span>
          </div>
          <h1 className="h1" style={{ marginBottom: '16px' }}>Privacy Policy</h1>
          <p className="lead" style={{ maxWidth: '600px', marginBottom: '12px' }}>
            We are committed to protecting your personal information and your right to privacy.
          </p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--mono)' }}>Last updated: {LAST_UPDATED}</p>
        </div>
      </div>

      {/* Content */}
      <div className="c" style={{ maxWidth: '760px', paddingBottom: '120px' }}>

        <Section title="1. Who We Are">
          <p><strong style={{ color: '#fff' }}>{COMPANY}</strong> is the data controller responsible for your personal data. We are registered in England and Wales. Our registered address is The Archery Tower, Duke Street, Burton Latimer, Northamptonshire NN15 5SG.</p>
        </Section>

        <Section title="2. Information We Collect">
          <p style={{ marginBottom: '12px' }}>We may collect and process the following categories of personal data:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong style={{ color: '#fff' }}>Identity & Contact Data</strong> — name, email address, phone number, company name, submitted via our contact forms.</li>
            <li><strong style={{ color: '#fff' }}>Technical Data</strong> — IP address, browser type and version, time zone, browser plug-in types, operating system, and platform.</li>
            <li><strong style={{ color: '#fff' }}>Usage Data</strong> — information about how you use our website, products, and services.</li>
            <li><strong style={{ color: '#fff' }}>Location Data</strong> — approximate geographic location derived from your IP address (only if you consent).</li>
            <li><strong style={{ color: '#fff' }}>Cookie Data</strong> — see our Cookie section below for full details.</li>
          </ul>
        </Section>

        <Section title="3. How We Use Your Information">
          <p style={{ marginBottom: '12px' }}>We use your personal data for the following purposes:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>To respond to your enquiries and provide the services you have requested.</li>
            <li>To improve and personalise your experience on our website.</li>
            <li>To send you marketing communications where you have opted in (you may opt out at any time).</li>
            <li>To comply with our legal and regulatory obligations.</li>
            <li>To analyse website traffic and user behaviour to improve our services.</li>
          </ul>
        </Section>

        <Section title="4. Cookies">
          <p style={{ marginBottom: '12px' }}>We use cookies and similar tracking technologies on our website. You can control your cookie preferences at any time via the cookie banner. The categories we use are:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong style={{ color: '#fff' }}>Essential Cookies</strong> — required for the website to function. Cannot be disabled.</li>
            <li><strong style={{ color: '#fff' }}>Analytics & Tracking Cookies</strong> — help us understand how visitors use our website (e.g. Google Analytics). Only set with your consent.</li>
            <li><strong style={{ color: '#fff' }}>Location Cookies</strong> — allow us to understand the geographic distribution of our visitors. Only set with your consent.</li>
          </ul>
        </Section>

        <Section title="5. Legal Basis for Processing">
          <p style={{ marginBottom: '12px' }}>Under UK GDPR, we rely on the following legal bases:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong style={{ color: '#fff' }}>Consent</strong> — for analytics, location tracking, and marketing communications.</li>
            <li><strong style={{ color: '#fff' }}>Contract</strong> — to fulfil service agreements you have entered into with us.</li>
            <li><strong style={{ color: '#fff' }}>Legitimate Interests</strong> — to improve our services and ensure website security.</li>
            <li><strong style={{ color: '#fff' }}>Legal Obligation</strong> — to comply with applicable laws and regulations.</li>
          </ul>
        </Section>

        <Section title="6. Data Sharing">
          <p style={{ marginBottom: '12px' }}>We do not sell your personal data. We may share data with:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>Trusted third-party service providers who assist in operating our website and services (e.g. cloud hosting providers including AWS and Microsoft Azure), subject to strict data processing agreements.</li>
            <li>Professional advisers including lawyers, accountants, and auditors.</li>
            <li>Regulatory authorities where required by law.</li>
          </ul>
        </Section>

        <Section title="7. Cloud Infrastructure & Data Security">
          <p style={{ marginBottom: '12px' }}>We process and store data using enterprise-grade cloud infrastructure provided by <strong style={{ color: '#fff' }}>Amazon Web Services (AWS)</strong> and <strong style={{ color: '#fff' }}>Microsoft Azure</strong>. Both platforms provide:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>Private network isolation using VPCs (Virtual Private Clouds) and Virtual Networks, ensuring your data is logically separated from other tenants.</li>
            <li>End-to-end encryption in transit (TLS 1.2+) and at rest (AES-256).</li>
            <li>Role-based access controls and audit logging.</li>
            <li>Data residency within the United Kingdom and European Economic Area where required.</li>
          </ul>
          <p style={{ marginTop: '12px' }}>We implement technical and organisational measures to protect your data against accidental loss, unauthorised access, disclosure, alteration, or destruction.</p>
        </Section>

        <Section title="8. Data Retention">
          <p>We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, including satisfying legal, accounting, or reporting requirements. Contact enquiry data is retained for up to 3 years. Analytics data is retained in aggregate, anonymised form.</p>
        </Section>

        <Section title="9. Your Rights">
          <p style={{ marginBottom: '12px' }}>Under UK GDPR you have the right to:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong style={{ color: '#fff' }}>Access</strong> — request a copy of the personal data we hold about you.</li>
            <li><strong style={{ color: '#fff' }}>Rectification</strong> — request correction of inaccurate data.</li>
            <li><strong style={{ color: '#fff' }}>Erasure</strong> — request deletion of your personal data in certain circumstances.</li>
            <li><strong style={{ color: '#fff' }}>Restriction</strong> — request that we restrict processing of your data.</li>
            <li><strong style={{ color: '#fff' }}>Portability</strong> — receive your data in a structured, machine-readable format.</li>
            <li><strong style={{ color: '#fff' }}>Object</strong> — object to processing based on legitimate interests or for direct marketing.</li>
            <li><strong style={{ color: '#fff' }}>Withdraw Consent</strong> — withdraw consent at any time where processing is based on consent.</li>
          </ul>
          <p style={{ marginTop: '12px' }}>To exercise any of these rights, contact us at <a href={`mailto:${EMAIL}`} style={{ color: 'var(--mint)' }}>{EMAIL}</a>. You also have the right to lodge a complaint with the <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--mint)' }}>Information Commissioner's Office (ICO)</a>.</p>
        </Section>

        <Section title="10. Changes to This Policy">
          <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting a notice on our website. We recommend reviewing this page periodically. The date at the top of this page indicates when this policy was last revised.</p>
        </Section>

        <Section title="11. Contact Us">
          <p>For any privacy-related queries or to exercise your rights, please contact our data team:</p>
          <div style={{ marginTop: '14px', padding: '16px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'var(--mono)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ color: '#fff' }}>{COMPANY}</span>
            <span>The Archery Tower, Duke Street, Burton Latimer, Northamptonshire NN15 5SG</span>
            <a href={`mailto:${EMAIL}`} style={{ color: 'var(--mint)' }}>{EMAIL}</a>
          </div>
          <p style={{ marginTop: '16px' }}>See also our <Link to="/terms" style={{ color: 'var(--mint)', textDecoration: 'underline' }}>Terms &amp; Conditions</Link>.</p>
        </Section>

      </div>
    </div>
  )
}
