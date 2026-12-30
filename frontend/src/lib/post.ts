/** What scripts/posts-plugin.ts makes from one file in content/posts. */
export type Post = {
  slug: string; title: string; category: string; date: string; summary: string
  tags: string[]; cover?: string; url?: string; draft: boolean; minutes: number; markdown: string
  headings: { id: string; text: string }[]
  parts: ({ html: string; pictures?: undefined } | { pictures: { src: string; alt: string }[]; html?: undefined })[]
}
