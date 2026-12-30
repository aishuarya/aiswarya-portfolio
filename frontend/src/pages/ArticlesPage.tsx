import { EntryList } from '../components/EntryList'
import { Layout } from '../components/Layout'
import { allArticles } from '../lib/articles'
import { content, getArticles, useLatest } from '../services/content'

export function ArticlesPage() {
  return (
    <Layout>
      <section className="page wrap">
        <h1>Articles</h1>
        <p>What I’ve published on Medium and elsewhere, on backend systems, distributed systems and AI agents.</p>
        <EntryList entries={allArticles(useLatest(content.articles, getArticles))} />
      </section>
    </Layout>
  )
}
