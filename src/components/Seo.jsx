import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'AI Bridge Solutions'
const ORIGIN = 'https://aibridgesolutions.co.uk'

// Per-route titles and descriptions. Keep titles under ~60 chars and
// descriptions under ~160 chars so Google/Bing show them in full.
const ROUTES = {
  '/': {
    title: `${SITE} | AI Automation, Consulting & Training for UK Businesses`,
    description: 'We help UK small and medium businesses automate repetitive work with practical AI — secure application development, workflow automation, post-quantum-cryptography readiness, consulting and training.',
  },
  '/about': {
    title: `About Us | ${SITE}`,
    description: 'Meet AI Bridge Solutions — a Northamptonshire AI consultancy making practical artificial intelligence accessible to UK small and medium businesses.',
  },
  '/services': {
    title: `AI Services | ${SITE}`,
    description: 'Workflow automation, digital marketing, cybersecurity, data analytics, custom software and technology consulting — practical AI services for UK SMEs.',
  },
  '/services/workflow-automation': {
    title: `Workflow Automation | ${SITE}`,
    description: 'Automate repetitive business processes end-to-end — approvals, emails, data entry and reporting — with AI workflows that include human oversight.',
  },
  '/services/digital-marketing': {
    title: `AI Digital Marketing | ${SITE}`,
    description: 'AI-assisted digital marketing for small businesses: content, campaigns and customer engagement that runs consistently without a big marketing team.',
  },
  '/services/cybersecurity': {
    title: `Cybersecurity | ${SITE}`,
    description: 'Pragmatic cybersecurity for SMEs — AI-assisted threat detection, monitoring and practical protections sized for smaller organisations.',
  },
  '/services/data-analytics': {
    title: `Data Analytics & AI Insights | ${SITE}`,
    description: 'Turn the data your business already collects into decisions — dashboards, reporting automation and AI-driven insight for UK SMEs.',
  },
  '/services/custom-software': {
    title: `Custom Software & AI Platforms | ${SITE}`,
    description: 'Bespoke software and AI platform development — tools built around your business processes rather than forcing your processes into off-the-shelf tools.',
  },
  '/services/technology-consulting': {
    title: `Technology Consulting | ${SITE}`,
    description: 'Independent AI and technology consulting for small businesses — honest guidance on where AI genuinely saves time and money, and where it does not.',
  },
  '/training': {
    title: `AI Training for Teams | ${SITE}`,
    description: 'Hands-on AI training for business teams — practical workshops that get your staff confidently using AI tools in their day-to-day work.',
  },
  '/ai-platform': {
    title: `The AI Platform | ${SITE}`,
    description: 'See the AI Bridge platform in action — one job followed through a complete automation workflow, plus video demos of real automations.',
  },
  '/contact': {
    title: `Contact Us | ${SITE}`,
    description: 'Talk to AI Bridge Solutions about automating part of your business — free initial conversation, no obligation. Northamptonshire, serving the UK.',
  },
  '/terms': {
    title: `Terms of Service | ${SITE}`,
    description: 'Terms of service for AI Bridge Solutions.',
    noindex: true,
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE}`,
    description: 'How AI Bridge Solutions collects, uses and protects your personal data.',
    noindex: true,
  },
}

function upsertMeta(attrs) {
  // attrs: { name?, property?, content }
  const sel = attrs.name ? `meta[name="${attrs.name}"]` : `meta[property="${attrs.property}"]`
  let el = document.head.querySelector(sel)
  if (!el) {
    el = document.createElement('meta')
    if (attrs.name) el.setAttribute('name', attrs.name)
    if (attrs.property) el.setAttribute('property', attrs.property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', attrs.content)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const route = ROUTES[pathname] || ROUTES['/']
    const url = `${ORIGIN}${pathname === '/' ? '/' : pathname}`

    document.title = route.title

    upsertMeta({ name: 'description', content: route.description })
    upsertMeta({ name: 'robots', content: route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1' })
    upsertMeta({ property: 'og:title', content: route.title })
    upsertMeta({ property: 'og:description', content: route.description })
    upsertMeta({ property: 'og:url', content: url })
    upsertMeta({ name: 'twitter:title', content: route.title })
    upsertMeta({ name: 'twitter:description', content: route.description })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
  }, [pathname])

  return null
}
