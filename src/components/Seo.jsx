import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { jsonLdFor, routeMeta } from '../seo/routes'

// Keeps the document head in step with client-side navigation. The same route data is
// baked into each page's HTML at build time (scripts/prerender.mjs), so crawlers that
// do not run JavaScript see the correct tags too.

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
    const route = routeMeta(pathname)

    document.title = route.title

    upsertMeta({ name: 'description', content: route.description })
    upsertMeta({ name: 'robots', content: route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1' })
    upsertMeta({ property: 'og:title', content: route.title })
    upsertMeta({ property: 'og:description', content: route.description })
    upsertMeta({ property: 'og:url', content: route.url })
    upsertMeta({ name: 'twitter:title', content: route.title })
    upsertMeta({ name: 'twitter:description', content: route.description })

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', route.url)

    document.head.querySelectorAll('script[data-route-ld]').forEach((el) => el.remove())
    for (const data of jsonLdFor(pathname)) {
      const el = document.createElement('script')
      el.type = 'application/ld+json'
      el.setAttribute('data-route-ld', '')
      el.textContent = JSON.stringify(data)
      document.head.appendChild(el)
    }
  }, [pathname])

  return null
}
