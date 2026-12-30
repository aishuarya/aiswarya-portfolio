import { existsSync } from 'node:fs'
import { basename } from 'node:path'
import { marked } from 'marked'
import type { Plugin } from 'vite'
import type { Post } from '../src/lib/post'

const plain = (html: string) => html.replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')

/** Turns one Markdown file into a post: "key: value" lines between the --- marks, then the text. */
export function parsePost(source: string, slug: string): Post {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
  if (!match) throw new Error(`${slug}.md needs a block between --- lines at the top`)
  const fields: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(':')
    if (at > 0) fields[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^(['"])(.*)\1$/, '$2')
  }
  for (const name of ['title', 'category', 'date', 'summary']) {
    if (!fields[name]) throw new Error(`${slug}.md is missing "${name}"`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)) throw new Error(`${slug}.md: date must look like 2027-01-15`)

  const markdown = match[2].trim()
  const parts: Post['parts'] = []
  const headings: Post['headings'] = []
  const html = (marked.parse(markdown, { async: false }) as string)
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
      const text = plain(inner)
      const base = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'part'
      const same = headings.filter((h) => h.id === base || h.id.startsWith(`${base}--`)).length
      const id = same ? `${base}--${same + 1}` : base
      headings.push({ id, text })
      return `<h2 id="${id}">${inner}</h2>`
    })
    .replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<pre>/g, '<div class="code"><button type="button">Copy</button><pre>').replace(/<\/pre>/g, '</pre></div>')
  // Two or more pictures in a row become a swipeable gallery.
  html.split(/<p>((?:\s*<img [^>]*>\s*){2,})<\/p>/).forEach((piece, i) => {
    if (i % 2 === 0) { if (piece.trim()) parts.push({ html: piece }) }
    else parts.push({ pictures: [...piece.matchAll(/<img src="([^"]*)" alt="([^"]*)"/g)].map(([, src, alt]) => ({ src: plain(src), alt: plain(alt) })) })
  })

  const pictures = [fields.cover, ...[...html.matchAll(/<img src="([^"]*)"/g)].map((m) => plain(m[1]))]
  for (const src of pictures) {
    if (src?.startsWith('/') && !existsSync(`public${decodeURI(src)}`)) throw new Error(`${slug}.md: public${src} does not exist`)
  }
  return {
    slug, title: fields.title, category: fields.category, date: fields.date, summary: fields.summary,
    tags: (fields.tags ?? '').replace(/^\[|\]$/g, '').split(',').map((tag) => tag.trim()).filter(Boolean),
    cover: fields.cover, url: fields.url, draft: fields.draft === 'true', markdown, parts, headings,
    minutes: Math.max(1, Math.round(markdown.split(/\s+/).length / 200)),
  }
}

/** Lets the site import content/posts/*.md. The Markdown is turned into HTML at build time. */
export function posts(): Plugin {
  let live = false
  return {
    name: 'posts',
    configResolved(config) { live = config.command === 'build' && process.env.VITE_SHOW_DRAFTS !== '1' },
    transform(source, id) {
      if (!id.endsWith('.md')) return null
      const post = parsePost(source, basename(id, '.md'))
      // A live build carries no draft text, not even inside the JavaScript file.
      return { code: `export default ${JSON.stringify(live && post.draft ? { draft: true } : post)}`, map: null }
    },
  }
}
