import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'

export { ROUTES, NOT_FOUND, ORIGIN, routeMeta, jsonLdFor, indexableRoutes } from './seo/routes.js'

// Used only at build time by scripts/prerender.mjs: renders a route to static HTML so
// crawlers, link previews and no-JavaScript visitors receive real content for every page.
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  )
}
