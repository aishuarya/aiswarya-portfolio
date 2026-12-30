// Writes every page as finished HTML, so it reads the same with or without JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { pages, notFound, render, feedXml, llmsTxt, robotsTxt, sitemapXml } = await import('../dist-ssr/entry-server.js')
const template = await readFile(join(dist, 'index.html'), 'utf8')

async function write(file, text) {
  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), text)
  console.log(`dist/${file}`)
}

for (const page of [...pages, notFound]) {
  const { head, body } = render(page.path)
  const html = template.replace('<!--page-head-->', () => head).replace('<!--page-body-->', () => body)
  if (html.includes('<!--page-')) throw new Error('index.html is missing a page placeholder')
  const name = page.path === '/' ? 'index' : page.path.slice(1)
  await write(`${name}.html`, html)
  if (page.markdown) await write(`${name}.md`, page.markdown())
}
await write('snapshot.json', await readFile(join(root, 'src/content/snapshot.json'), 'utf8'))
await write('feed.xml', feedXml())
await write('llms.txt', llmsTxt())
await write('robots.txt', robotsTxt())
await write('sitemap.xml', sitemapXml())
await rm(join(root, 'dist-ssr'), { recursive: true })
