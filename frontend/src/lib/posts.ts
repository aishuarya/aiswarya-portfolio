import { SHOW_DRAFTS } from '../data/site'
import type { Post } from './post'

export type { Post }

const files = import.meta.glob<Post>('../../content/posts/*.md', { eager: true, import: 'default' })

const all = Object.values(files)
  .filter((post) => !post.draft || SHOW_DRAFTS)
  .sort((a, b) => b.date.localeCompare(a.date))

/** Written on this site, newest first. Each has its own page. */
export const posts = all.filter((post) => !post.url)
/** Published somewhere else, such as LinkedIn. Listed with the articles. */
export const elsewhere = all.filter((post) => post.url)
export const postPath = (post: Post) => `/posts/${post.slug}`
