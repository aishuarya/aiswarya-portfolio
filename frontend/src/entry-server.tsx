// Used at build time by scripts/prerender.mjs to write each page as plain HTML.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { findPage } from './pages'
import { pageHead } from './lib/head'

export { pages, notFound } from './pages'
export { feedXml, llmsTxt, robotsTxt, sitemapXml } from './lib/discovery'

export function render(path: string) {
  const page = findPage(path)
  const { Component } = page
  return { head: pageHead(page), body: renderToString(<StrictMode><Component /></StrictMode>) }
}
