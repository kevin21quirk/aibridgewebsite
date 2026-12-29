import { SERVICES } from '../data/services.js'
import { GENERAL_FAQS } from '../data/site.js'

// Route metadata shared by the browser (Seo.jsx), the build-time prerenderer and the
// sitemap generator. The canonical host is www: the apex domain redirects to it, and a
// canonical that points at a redirect tells search engines the wrong address.
export const SITE = 'AI Bridge Solutions'
export const ORIGIN = 'https://www.aibridgesolutions.co.uk'

const SERVICE_META = {
  'workflow-automation': {
    title: `Workflow Automation for UK SMEs | ${SITE}`,
    description: 'Automate repetitive business processes end to end (invoices, data entry, onboarding and reporting) with AI workflows that keep human approval where it matters.',
  },
  'digital-marketing': {
    title: `AI Digital Marketing for Small Businesses | ${SITE}`,
    description: 'AI-assisted digital marketing for UK small businesses: content, campaigns and customer engagement that run consistently without a big marketing team.',
  },
  cybersecurity: {
    title: `Cybersecurity for UK Small Businesses | ${SITE}`,
    description: 'Proportionate cybersecurity for UK SMEs: AI-assisted threat monitoring, anomaly detection, compliance support and incident response.',
  },
  'data-analytics': {
    title: `Data Analytics & AI Insights for SMEs | ${SITE}`,
    description: 'Turn the data your business already collects into decisions: dashboards, automated reporting and AI-driven insight for UK small and medium businesses.',
  },
  'custom-software': {
    title: `Custom Software & AI Platform Development | ${SITE}`,
    description: 'Bespoke software and AI platform development for UK businesses: tools built around your processes, starting with a tightly scoped first version.',
  },
  'technology-consulting': {
    title: `AI & Technology Consulting for UK SMEs | ${SITE}`,
    description: 'Independent AI and technology consulting for small businesses: honest guidance on where AI genuinely saves time and money, and where it does not.',
  },
}

export const ROUTES = {
  '/': {
    title: `AI Automation for UK Small Businesses | ${SITE}`,
    description: 'Practical AI automation, consulting and training for UK small and medium businesses. Automate repetitive work, protect your data and train your team. Free initial conversation, no obligation.',
    crumb: 'Home',
  },
  '/services': {
    title: `AI Automation & Consulting Services for UK SMEs | ${SITE}`,
    description: 'Workflow automation, cybersecurity, data analytics, custom software, AI-assisted marketing and technology consulting: practical AI services for UK small and medium businesses.',
    crumb: 'Services',
  },
  ...Object.fromEntries(
    SERVICES.map((s) => [`/services/${s.slug}`, { ...SERVICE_META[s.slug], crumb: s.title, parent: '/services', service: s.slug }]),
  ),
  '/post-quantum-security': {
    title: `Post-Quantum Security Readiness for UK Businesses | ${SITE}`,
    description: 'What post-quantum cryptography (PQC) means for UK businesses: why RSA and ECC must evolve, the NIST standards, the NCSC 2028, 2031 and 2035 milestones, and how to check your readiness.',
    crumb: 'Post-Quantum Security',
  },
  '/training': {
    title: `AI Training for Teams & Individuals | ${SITE}`,
    description: 'Hands-on AI training for business teams and individuals: practical sessions that get people confidently using AI tools in their day-to-day work.',
    crumb: 'Training',
  },
  '/ai-platform': {
    title: `AI Bridge Operations: The AI Agent Platform | ${SITE}`,
    description: 'See the AI Bridge platform in action: AI agents that carry out real operational work inside rules you set, with human approvals and a complete audit trail.',
    crumb: 'AI Platform',
  },
  '/about': {
    title: `About Us | ${SITE}`,
    description: 'Meet AI Bridge Solutions, a Northamptonshire AI consultancy making practical artificial intelligence accessible to UK small and medium businesses.',
    crumb: 'About',
  },
  '/contact': {
    title: `Contact Us: Book a Free Consultation | ${SITE}`,
    description: 'Talk to AI Bridge Solutions about automating part of your business. Free initial conversation, no obligation. Based in Northamptonshire, serving the UK.',
    crumb: 'Contact',
  },
  '/terms': {
    title: `Terms of Service | ${SITE}`,
    description: 'Terms of service for AI Bridge Solutions.',
    crumb: 'Terms',
    noindex: true,
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE}`,
    description: 'How AI Bridge Solutions collects, uses and protects your personal data.',
    crumb: 'Privacy',
    noindex: true,
  },
}

export const NOT_FOUND = {
  title: `Page Not Found | ${SITE}`,
  description: 'The page you were looking for does not exist.',
  noindex: true,
}

export const normalisePath = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || '/'

export function routeMeta(pathname) {
  const path = normalisePath(pathname)
  const route = ROUTES[path] ?? NOT_FOUND
  return { ...route, path, url: `${ORIGIN}${path}`, found: path in ROUTES }
}

export const indexableRoutes = () => Object.keys(ROUTES).filter((p) => !ROUTES[p].noindex)

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

/** Route-specific structured data. The site-wide Organization and WebSite blocks live in index.html. */
export function jsonLdFor(pathname) {
  const { path, found, url, parent, crumb, service, description } = routeMeta(pathname)
  if (!found) return []
  const out = []

  if (path !== '/') {
    const trail = [['Home', `${ORIGIN}/`]]
    if (parent) trail.push([ROUTES[parent].crumb, `${ORIGIN}${parent}`])
    trail.push([crumb, url])
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    })
  }

  if (service) {
    const s = SERVICES.find((x) => x.slug === service)
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      serviceType: s.title,
      description,
      url,
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      provider: { '@type': 'ProfessionalService', name: SITE, url: `${ORIGIN}/` },
    })
    out.push(faqSchema(s.faqs))
  }

  if (path === '/services') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'AI services for UK small and medium businesses',
      itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${ORIGIN}/services/${s.slug}` })),
    })
    out.push(faqSchema(GENERAL_FAQS))
  }

  return out
}
