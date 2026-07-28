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

export default function Terms() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '100px' }}>
      {/* Hero */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: '48px', marginBottom: '64px' }}>
        <div className="c">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 16px', borderRadius: '24px', background: 'rgba(123,92,255,0.12)', border: '1px solid rgba(123,92,255,0.3)', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, color: 'var(--violet)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Legal</span>
          </div>
          <h1 className="h1" style={{ marginBottom: '16px' }}>Terms &amp; Conditions</h1>
          <p className="lead" style={{ maxWidth: '600px', marginBottom: '12px' }}>
            Please read these terms carefully before using our website or services.
          </p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--mono)' }}>Last updated: {LAST_UPDATED}</p>
        </div>
      </div>

      {/* Content */}
      <div className="c" style={{ maxWidth: '760px', paddingBottom: '120px' }}>

        <Section title="1. Agreement to Terms">
          <p>By accessing or using the website of <strong style={{ color: '#fff' }}>{COMPANY}</strong> ("we", "our", "us") at aibridgesolutions.co.uk, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our website or services.</p>
        </Section>

        <Section title="2. Our Services">
          <p>AI Bridge Solutions Ltd provides artificial intelligence consulting, workflow automation, digital marketing, cybersecurity, data analytics, custom software development, technology consulting, cloud services, and AI training. Detailed service descriptions are available on our website and in individual service agreements.</p>
        </Section>

        <Section title="3. Intellectual Property">
          <p style={{ marginBottom: '12px' }}>All content on this website — including text, images, graphics, logos, icons, software, and the overall design — is the property of {COMPANY} or its content suppliers and is protected by UK and international copyright laws.</p>
          <p>You may not reproduce, distribute, modify, create derivative works of, publicly display, or commercially exploit any content from this website without our prior written consent.</p>
        </Section>

        <Section title="4. Use of Website">
          <p style={{ marginBottom: '12px' }}>You agree to use this website only for lawful purposes and in a way that does not infringe the rights of others. You must not:</p>
          <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Use the website in any way that violates applicable local, national, or international laws or regulations.</li>
            <li>Transmit any unsolicited promotional material or spam.</li>
            <li>Attempt to gain unauthorised access to any part of our website, systems, or servers.</li>
            <li>Interfere with the proper operation of this website.</li>
            <li>Use automated tools to scrape, index, or otherwise collect data from this website without consent.</li>
          </ul>
        </Section>

        <Section title="5. Disclaimers & Limitation of Liability">
          <p style={{ marginBottom: '12px' }}>This website and its contents are provided on an "as is" basis. We make no warranties, express or implied, regarding the accuracy, reliability, or completeness of any information on this website.</p>
          <p>To the fullest extent permitted by law, {COMPANY} shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of, or inability to use, this website or our services.</p>
        </Section>

        <Section title="6. Third-Party Links">
          <p>Our website may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.</p>
        </Section>

        <Section title="7. Privacy">
          <p>Your use of this website is also governed by our <Link to="/privacy" style={{ color: 'var(--mint)', textDecoration: 'underline' }}>Privacy Policy</Link>, which is incorporated into these Terms by reference.</p>
        </Section>

        <Section title="8. Governing Law">
          <p>These Terms shall be governed by and construed in accordance with the laws of England and Wales. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
        </Section>

        <Section title="9. Changes to These Terms">
          <p>We reserve the right to update these Terms at any time. Continued use of the website following any changes constitutes your acceptance of the new Terms. We recommend reviewing this page periodically.</p>
        </Section>

        <Section title="10. Contact Us">
          <p>If you have any questions about these Terms, please contact us at:</p>
          <div style={{ marginTop: '14px', padding: '16px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'var(--mono)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ color: '#fff' }}>{COMPANY}</span>
            <span>The Archery Tower, Duke Street, Burton Latimer, Northamptonshire NN15 5SG</span>
            <a href={`mailto:${EMAIL}`} style={{ color: 'var(--mint)' }}>{EMAIL}</a>
          </div>
        </Section>

      </div>
    </div>
  )
}
