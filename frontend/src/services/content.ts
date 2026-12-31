import { useEffect, useState } from 'react'
import snapshot from '../content/snapshot.json'

export type Project = {
  id: number; name: string; full_name: string; description: string | null; html_url: string
  homepage: string | null; language: string | null; topics: string[]
}
export type Article = { title: string; url: string; description: string; tags: string[]; publishedAt: string | null }

export type Video = { id: string; title: string; url: string; description: string; publishedAt: string | null }

/** Newest version on Docker Hub or Maven Central. The id is docker:user/image or maven:group:artifact. */
export type Release = { id: string; version: string }

/** Saved at build time by scripts/sync-content.mjs, so it is in the HTML without JavaScript. */
export const content: { projects: Project[]; articles: Article[]; videos: Video[]; releases: Release[] } = snapshot

// Leave VITE_API_BASE_URL unset to publish the frontend on its own, without the backend.
const API = import.meta.env.VITE_API_BASE_URL

async function getList<T>(path: string): Promise<T[]> {
  if (!API) return []
  const response = await fetch(`${API}${path}`)
  if (!response.ok) throw new Error(`${path} returned ${response.status}`)
  return response.json()
}
export const getProjects = () => getList<Project>('/projects')
export const getArticles = () => getList<Article>('/articles')
export const getVideos = () => getList<Video>('/videos')

/** Starts with the saved copy and swaps in newer data from the backend when there is any. */
export function useLatest<T>(saved: T[], load: () => Promise<T[]>): T[] {
  const [items, setItems] = useState(saved)
  useEffect(() => {
    let active = true
    load().then(
      (latest) => { if (active && latest.length) setItems(latest) },
      (error) => console.warn('Showing the saved copy:', error),
    )
    return () => { active = false }
  }, [load])
  return items
}
