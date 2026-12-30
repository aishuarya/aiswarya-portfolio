import { useState } from 'react'
import { Layout } from '../components/Layout'
import { PostCard } from '../components/PostCard'
import { posts } from '../lib/posts'

const categories = [...new Set(posts.map((post) => post.category))].sort()

export function PostsPage() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = posts.filter((post) => {
    const text = [post.title, post.summary, post.category, ...post.tags, post.markdown].join(' ').toLowerCase()
    return (!category || post.category === category) && words.every((word) => text.includes(word))
  })

  return (
    <Layout>
      <section className="page wrap">
        <h1>Posts and docs</h1>
        <p>Guides and notes I write here, step by step. Every one is open to read in full.</p>
        <div className="find">
          <input type="search" aria-label="Search posts and docs" placeholder="Search posts and docs" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="filters" role="group" aria-label="Category">
            {['', ...categories].map((name) => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
                {name || 'All'} <span>{name ? posts.filter((post) => post.category === name).length : posts.length}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="post-grid">{found.map((post) => <li key={post.slug}><PostCard post={post} /></li>)}</ul>
        <p role="status">{found.length ? '' : 'Nothing matches. Try another word or choose All.'}</p>
      </section>
    </Layout>
  )
}
