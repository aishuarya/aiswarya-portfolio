// Saves your GitHub projects, Medium articles, YouTube videos and published versions into src/content/snapshot.json,
// so they are part of the built HTML. If a service is unreachable, the last saved copy is kept:
// the one on the live site when START_FROM_LIVE_SITE is set, otherwise the one in this file.
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { XMLParser } from 'fast-xml-parser'
import { createServer } from 'vite'

const FILE = new URL('../src/content/snapshot.json', import.meta.url)

const decode = (text) => text
  .replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')

/** Opening sentences of an article as plain text, cut at a word. */
export function excerpt(html, max = 200) {
  const text = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .slice(0, 4)
    .map(([, p]) => decode(p.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .map((p) => (/[.!?:…]$/.test(p) ? p : `${p}.`))
    .join(' ')
  return text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max)).replace(/[.,;:]$/, '')}…`
}

export function parseFeed(xml) {
  const { rss } = new XMLParser({ isArray: (name) => name === 'item' || name === 'category' }).parse(xml)
  return (rss.channel.item ?? []).map((item) => ({
    title: decode(String(item.title)).trim(),
    url: String(item.link).trim().split('?')[0],
    description: excerpt(String(item['content:encoded'] ?? item.description ?? '')),
    tags: (item.category ?? []).map(String),
    publishedAt: new Date(item.pubDate).toISOString(),
  }))
}

export function parseVideos(xml) {
  const parser = new XMLParser({ ignoreAttributes: false, isArray: (name) => name === 'entry' })
  return (parser.parse(xml).feed.entry ?? []).map((entry) => ({
    id: String(entry['yt:videoId']),
    title: decode(String(entry.title)).trim(),
    url: entry.link['@_href'],
    description: decode(String(entry['media:group']?.['media:description'] ?? '')).replace(/#[^\s#]+/g, '').replace(/\s+/g, ' ').trim(),
    publishedAt: new Date(entry.published).toISOString(),
  }))
}

/** Starred repositories that belong to the user. Star or unstar your own repos to choose what shows. */
export function pickProjects(repos, username) {
  return repos
    .filter((r) => !r.fork && r.full_name.toLowerCase().startsWith(`${username.toLowerCase()}/`))
    .map(({ id, name, full_name, description, html_url, homepage, language, topics }) =>
      ({ id, name, full_name, description, html_url, homepage, language, topics }))
}

/** Feeds hold only the newest items (Medium 10, YouTube 15), so older ones are carried over. */
const keepOlder = (latest, saved, key) =>
  latest.length ? [...latest, ...saved.filter((old) => !latest.some((item) => item[key] === old[key]))] : latest

/** Highest x.y.z among Docker tags. */
export const newestTag = (tags) => tags.filter((t) => /^v?\d+\.\d+\.\d+$/.test(t)).sort((a, b) => b.replace('v', '').localeCompare(a.replace('v', ''), 'en', { numeric: true }))[0]

/** Newest published versions of everything in content/production.json. What cannot be reached keeps its saved version. */
async function readReleases(saved) {
  const { artifacts } = JSON.parse(await readFile(new URL('../content/production.json', import.meta.url), 'utf8'))
  const lookups = artifacts.flatMap(({ docker, maven }) => [
    docker && [`docker:${docker.image}`, async () => {
      const { results } = await (await get(`https://hub.docker.com/v2/repositories/${docker.image}/tags?page_size=100`)).json()
      return newestTag(results.map((tag) => tag.name))
    }],
    maven && [`maven:${maven.group}:${maven.artifact}`, async () => {
      const xml = await (await get(`https://repo1.maven.org/maven2/${maven.group.replaceAll('.', '/')}/${maven.artifact}/maven-metadata.xml`)).text()
      return xml.match(/<release>(.+?)<\/release>/)?.[1]
    }],
  ].filter(Boolean))
  return (await Promise.all(lookups.map(async ([id, load]) => {
    let version
    try { version = await load() } catch (error) { console.warn(`${id}: ${error.message}`) }
    version ??= saved.find((release) => release.id === id)?.version
    return version && { id, version }
  }))).filter(Boolean)
}

async function get(url) {
  const headers = { 'User-Agent': 'portfolio-build' }
  // GitHub limits builds that share an address unless they sign in. The publishing job passes its own token.
  if (process.env.GITHUB_TOKEN && url.startsWith('https://api.github.com/')) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`${response.status} from ${new URL(url).host}`)
  return response
}

async function main() {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true }, logLevel: 'error' })
  const { profile } = await vite.ssrLoadModule('/src/data/profile.ts')
  const { youtubeChannelId } = await vite.ssrLoadModule('/src/data/channels.ts')
  const { SITE_URL } = await vite.ssrLoadModule('/src/data/site.ts')
  await vite.close()
  const github = profile.github.split('/').filter(Boolean).pop()
  const medium = profile.medium.split('/').filter(Boolean).pop()

  const saved = JSON.parse(await readFile(FILE, 'utf8'))
  if (process.env.START_FROM_LIVE_SITE) {
    try {
      const live = await (await get(`${SITE_URL}/snapshot.json`)).json()
      for (const key of Object.keys(saved)) if (Array.isArray(live[key]) && live[key].length) saved[key] = live[key]
      console.log('started from the live copy')
    } catch (error) {
      console.warn(`no live copy yet (${error.message})`)
    }
  }
  const update = async (key, load) => {
    try {
      const fresh = await load()
      if (!fresh.length) throw new Error('nothing returned')
      saved[key] = fresh
      console.log(`${key}: ${fresh.length} saved`)
    } catch (error) {
      console.warn(`${key}: kept the last saved copy (${error.message})`)
    }
  }
  await update('projects', async () =>
    pickProjects(await (await get(`https://api.github.com/users/${github}/starred?per_page=100`)).json(), github))
  await update('articles', async () =>
    keepOlder(parseFeed(await (await get(`https://medium.com/feed/${medium}`)).text()), saved.articles, 'url'))
  await update('releases', () => readReleases(saved.releases))
  if (youtubeChannelId) await update('videos', async () =>
    keepOlder(parseVideos(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`)).text()), saved.videos, 'id'))
  await writeFile(FILE, `${JSON.stringify(saved, null, 2)}\n`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main()
