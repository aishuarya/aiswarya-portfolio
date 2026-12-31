import { allChannels, hiddenVideos, show } from '../data/channels'
import { delivery } from '../data/delivery'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { products } from '../data/production'
import { featured, repoNotes } from '../data/projects'
import { SITE_URL } from '../data/site'
import { skillGroups } from '../data/skills'
import { tools } from '../data/tools'
import { content } from '../services/content'
import { allArticles } from './articles'
import { postPath, posts } from './posts'

const link = (href: string) => (href.startsWith('/') ? SITE_URL + href : href)
const document = (parts: string[]) => `${parts.join('\n\n')}\n`

const articleList = () => allArticles(content.articles)
  .map((e) => `- [${e.title}](${e.href}) (${e.source}${e.date ? `, ${e.date}` : ''}): ${e.summary}`).join('\n')

const postList = () => posts
  .map((p) => `- [${p.title}](${link(postPath(p))}) (${p.category}, ${p.date}): ${p.summary}`).join('\n')

const toolList = () => tools.map((tool) => [
  tool.link ? `- [${tool.name}](${link(tool.link)}): ${tool.summary}` : `- ${tool.name} (planned): ${tool.summary}`,
  ...(tool.features ?? []).map((item) => `  - ${item.name}: ${item.about}`),
].join('\n')).join('\n')

const productList = () => products.map((p) => [
  `### ${p.name}\n\n${p.summary}`,
  [
    ...(p.features ?? []).map((f) => `- ${f.name}: ${f.about}`),
    ...p.packages.map((k) => `- ${k.registry}: ${k.link ? `[${k.name}](${k.link}), version ${k.version}` : `${k.name} (not published yet)`}`),
    ...(p.link ? [`- Open it: ${link(p.link)}`] : []),
    ...(p.code ? [`- Source code: ${p.code}`] : []),
  ].join('\n'),
  ...p.packages.map((k) => `${k.registry}:\n\n\`\`\`\n${k.snippet}\n\`\`\``),
].join('\n\n')).join('\n\n')

export const postsMarkdown = () => document([`# Posts and docs by ${profile.name}`, postList()])
export const articlesMarkdown = () => document([`# Articles by ${profile.name}`, articleList()])
export const toolsMarkdown = () => document([`# Tools by ${profile.name}`, toolList()])

/** The home page as Markdown, from the same data as the visible page. */
export function homeMarkdown(): string {
  const more = content.projects.filter((p) => p.name !== featured.repo)
  return document([
    `# ${profile.name}`,
    `> ${profile.headline}. Based in ${profile.location}.`,
    `${profile.tagline} ${profile.summary}`,
    `## ${delivery.title}`,
    delivery.stages.map((s, i) => `${i + 1}. ${s.name}: ${s.text} (${s.tools})`).join('\n'),
    ...(products.length ? ['## Production', productList()] : []),
    '## AI projects',
    `### [${featured.title}](${profile.github}/${featured.repo})\n\n- The problem: ${featured.problem}\n- What I built: ${featured.built}\n- Where it runs: ${featured.platform}`,
    ...(more.length ? [more.map((p) => `- [${p.name}](${p.html_url}): ${p.description || repoNotes[p.name] || p.language || 'project'}`).join('\n')] : []),
    '## Experience',
    ...experience.map((job) => `### ${job.role}, ${job.company} (${job.period})\n\n${job.summary.map((s) => `- ${s}`).join('\n')}`),
    ...(posts.length ? ['## Posts and docs', postList()] : []),
    '## Articles',
    articleList(),
    '## Tools',
    toolList(),
    `## ${show.name}`,
    show.about,
    content.videos.filter((v) => !hiddenVideos.includes(v.id)).map((v) => `- [${v.title}](${v.url})${v.description ? `: ${v.description}` : ''}`).join('\n'),
    '## Skills',
    skillGroups.map((g) => `- ${g.title}: ${g.skills.join(', ')}`).join('\n'),
    '## Contact',
    [`- Email: ${profile.email}`, ...allChannels.map((c) => `- ${c.name}: ${c.url}`)].join('\n'),
  ])
}
