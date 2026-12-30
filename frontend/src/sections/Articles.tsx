import { Arrow } from '../components/Arrow'
import { EntryList } from '../components/EntryList'
import { allArticles } from '../lib/articles'
import { content, getArticles, useLatest } from '../services/content'

export function Articles() {
  const entries = allArticles(useLatest(content.articles, getArticles))

  return (
    <section className="section wrap" id="articles">
      <div className="section-head">
        <h2>Articles</h2>
        <a href="/articles">All {entries.length} articles<Arrow /></a>
      </div>
      <EntryList entries={entries.slice(0, 5)} />
    </section>
  )
}
