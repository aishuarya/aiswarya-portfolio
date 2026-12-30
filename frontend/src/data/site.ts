// The one place that sets your public address. Canonical links, the sitemap,
// robots.txt, llms.txt, the feed and the structured data all use it.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://aiswaryapm.in').replace(/\/$/, '')

export const BUILD_DATE = __BUILD_DATE__

// Drafts and planned tools show in `npm run dev`
// and in `npm run build:preview`, never on the live site.
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === '1'
