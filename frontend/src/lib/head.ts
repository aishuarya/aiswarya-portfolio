import { allChannels } from '../data/channels'
import { experience } from '../data/experience'
import { products } from '../data/production'
import { profile } from '../data/profile'
import { BUILD_DATE, SITE_URL } from '../data/site'
import { skillGroups } from '../data/skills'
import type { Page } from '../pages'
import { content } from '../services/content'

export const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export const pageUrl = (path: string) => `${SITE_URL}${path}`
export const markdownPath = (path: string) => (path === '/' ? '/index.md' : `${path}.md`)

/** schema.org description of who this is, for search engines and AI tools. */
function structuredData() {
  const person = `${SITE_URL}/#person`
  const current = experience.find((job) => job.end === null)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage', '@id': `${SITE_URL}/#page`, url: `${SITE_URL}/`, name: profile.name,
        dateModified: BUILD_DATE, inLanguage: 'en', mainEntity: { '@id': person },
      },
      {
        '@type': 'Person', '@id': person, name: profile.name, url: `${SITE_URL}/`,
        jobTitle: profile.jobTitle, description: profile.summary, email: `mailto:${profile.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
        ...(current && { worksFor: { '@type': 'Organization', name: current.company } }),
        knowsAbout: skillGroups.flatMap((group) => group.skills),
        sameAs: allChannels.map((channel) => channel.url),
      },
      ...products.map((product) => ({
        '@type': 'SoftwareSourceCode', name: product.name, description: product.summary, codeRepository: product.code,
        keywords: product.tags, author: { '@id': person }, sameAs: product.packages.flatMap((p) => p.link ?? []),
      })),
      ...content.videos.map((video) => ({
        '@type': 'VideoObject', name: video.title, description: video.description || video.title, url: video.url,
        uploadDate: video.publishedAt, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`, creator: { '@id': person },
      })),
      ...content.articles.map((article) => ({
        '@type': 'BlogPosting', headline: article.title, url: article.url,
        ...(article.publishedAt && { datePublished: article.publishedAt }),
        description: article.description, keywords: article.tags, author: { '@id': person },
      })),
    ],
  }
}

const postData = (page: Page) => page.post && ({
  '@context': 'https://schema.org', '@type': 'TechArticle',
  headline: page.post.title, description: page.post.summary, datePublished: page.post.date, keywords: page.post.tags, articleSection: page.post.category,
  url: pageUrl(page.path), author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: profile.name, url: `${SITE_URL}/` },
})

export function pageHead(page: Page): string {
  const title = escape(page.title)
  const description = escape(page.description)
  if (page.path === '/404') return `<title>${title}</title>\n    <meta name="robots" content="noindex" />`
  const url = pageUrl(page.path)
  const data = page.path === '/' ? structuredData() : postData(page)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="author" content="${escape(profile.name)}" />`,
    `<link rel="canonical" href="${url}" />`,
    page.markdown && `<link rel="alternate" type="text/markdown" href="${markdownPath(page.path)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${escape(profile.name)}" href="/feed.xml" />`,
    page.post?.draft && '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="${page.path === '/' ? 'profile' : page.post ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    data && `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
