import type { ComponentType } from 'react'
import { profile } from '../data/profile'
import { articlesMarkdown, homeMarkdown, postsMarkdown, toolsMarkdown } from '../lib/markdown'
import { postPath, posts, type Post } from '../lib/posts'
import { ArticlesPage } from './ArticlesPage'
import { Home } from './Home'
import { NotFound } from './NotFound'
import { PostPage } from './PostPage'
import { PostsPage } from './PostsPage'
import { ToolsPage } from './ToolsPage'

export type Page = {
  path: string // '/' or '/tools/text-compare'
  title: string
  description: string
  Component: ComponentType
  markdown?: () => string // also published as <path>.md for AI tools
  post?: Post
}

// To add a tool page, create its component in this folder, add one entry here with the path
// '/tools/your-tool', and set that path as the tool's link in content/tools.json.
// Posts need no entry: every file in content/posts gets its page below.
export const pages: Page[] = [
  {
    path: '/',
    title: `${profile.name} | Backend engineer, Kubernetes and performance testing`,
    description: `${profile.name} is a backend engineer and module lead in ${profile.location}, working with Java, Kubernetes, performance testing, FMEA and Jenkins pipelines, and building AI agents in personal time.`,
    Component: Home,
    markdown: homeMarkdown,
  },
  ...(posts.length ? [{
    path: '/posts',
    title: `Posts and docs | ${profile.name}`,
    description: `Step-by-step guides and notes by ${profile.name}.`,
    Component: PostsPage,
    markdown: postsMarkdown,
  }] : []),
  {
    path: '/articles',
    title: `Articles | ${profile.name}`,
    description: `Articles by ${profile.name} on backend systems, distributed systems and AI agents.`,
    Component: ArticlesPage,
    markdown: articlesMarkdown,
  },
  {
    path: '/tools',
    title: `Tools | ${profile.name}`,
    description: `Tools and Claude skills made by ${profile.name}.`,
    Component: ToolsPage,
    markdown: toolsMarkdown,
  },
  ...posts.map((post) => ({
    path: postPath(post),
    title: `${post.title} | ${profile.name}`,
    description: post.summary,
    Component: () => <PostPage post={post} />,
    markdown: () => `# ${post.title}\n\n${post.category}, by ${profile.name}, ${post.date}\n\n${post.markdown}\n`,
    post,
  })),
]

export const notFound: Page = {
  path: '/404',
  title: `Page not found | ${profile.name}`,
  description: 'This page does not exist.',
  Component: NotFound,
}

export function findPage(pathname: string): Page {
  const path = pathname.replace(/(\/index)?(\.html)?\/?$/, '') || '/'
  return pages.find((page) => page.path === path) ?? notFound
}
