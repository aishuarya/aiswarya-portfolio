import type { Article } from '../services/content'
import { elsewhere } from './posts'

export type Entry = {
  title: string; summary: string; href: string; date: string | null; tags: string[]; source: string; draft?: boolean
}

const sites: Record<string, string> = {
  'linkedin.com': 'LinkedIn', 'instagram.com': 'Instagram', 'youtube.com': 'YouTube', 'x.com': 'X', 'dev.to': 'DEV',
}
function siteName(url: string) {
  const host = new URL(url).host.replace(/^(www|in)\./, '')
  return sites[host] ?? host
}

/** Medium articles and anything else published on other sites, newest first. */
export function allArticles(articles: Article[]): Entry[] {
  return [
    ...elsewhere.map((post) => ({
      title: post.title, summary: post.summary, date: post.date, tags: post.tags, draft: post.draft,
      href: post.url!, source: siteName(post.url!),
    })),
    ...articles.map((article) => ({
      title: article.title, summary: article.description, href: article.url,
      date: article.publishedAt?.slice(0, 10) ?? null, tags: article.tags, source: 'Medium',
    })),
  ].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

const aiTags = /^(ai|llm|rag)$|agent|langchain|crew-ai/
export const isAboutAi = (entry: Entry) => entry.tags.some((tag) => aiTags.test(tag.toLowerCase()))
