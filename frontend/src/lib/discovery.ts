import { allChannels } from '../data/channels'
import { profile } from '../data/profile'
import { BUILD_DATE, SITE_URL } from '../data/site'
import { pages } from '../pages'
import { escape, markdownPath, pageUrl } from './head'
import { posts, postPath } from './posts'

// "*" already allows everyone. These are named so the welcome is explicit.
const aiCrawlers = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot',
  'meta-externalagent', 'CCBot',
]

export const robotsTxt = () =>
  `User-agent: *\nAllow: /\n\n${aiCrawlers.map((bot) => `User-agent: ${bot}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`

export const sitemapXml = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((page) => `  <url><loc>${pageUrl(page.path)}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`

/** Short guide for AI tools (llmstxt.org format) that points to the Markdown pages. */
export const llmsTxt = () => [
  `# ${profile.name}`,
  `> ${profile.headline}. Based in ${profile.location}.`,
  profile.summary,
  '## Pages',
  pages.map((page) => `- [${page.title}](${pageUrl(page.markdown ? markdownPath(page.path) : page.path)}): ${page.description}`).join('\n'),
  '## Profiles',
  allChannels.map((c) => `- [${c.name}](${c.url})`).join('\n'),
].join('\n\n') + '\n'

/** Your own posts for feed readers. */
export const feedXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${escape(profile.name)}</title><link>${SITE_URL}/posts</link><description>${escape(profile.headline)}</description>
${posts.map((post) => `  <item><title>${escape(post.title)}</title><link>${pageUrl(postPath(post))}</link><guid>${pageUrl(postPath(post))}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${escape(post.summary)}</description></item>`).join('\n')}
</channel></rss>
`
