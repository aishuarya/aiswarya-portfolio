import type { MouseEvent } from 'react'
import { Gallery } from '../components/Gallery'
import { Layout } from '../components/Layout'
import { PostCard } from '../components/PostCard'
import { profile } from '../data/profile'
import { formatDate } from '../lib/format'
import { posts, type Post } from '../lib/posts'

async function copyCode(event: MouseEvent) {
  const button = (event.target as Element).closest<HTMLButtonElement>('.code > button')
  if (!button) return
  try {
    await navigator.clipboard.writeText(button.nextElementSibling!.textContent!.trimEnd())
    button.textContent = 'Copied'
  } catch {
    button.textContent = 'Select the text to copy'
  }
  setTimeout(() => { button.textContent = 'Copy' }, 2000)
}

export function PostPage({ post }: { post: Post }) {
  const others = posts.filter((other) => other !== post)
  const more = [...others.filter((o) => o.category === post.category), ...others.filter((o) => o.category !== post.category)].slice(0, 3)

  return (
    <Layout>
      <article className="page post wrap">
        <header>
          <p><a href="/posts">All posts and docs</a></p>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
          <p className="mono">
            <span>{post.category}</span><span>{post.minutes} min read</span>
            <span>{profile.name}, <time dateTime={post.date}>{formatDate(post.date)}</time></span>
            {post.draft && <span className="tag">Draft</span>}
          </p>
        </header>
        {post.headings.length > 1 && (
          <nav className="toc" aria-labelledby="toc">
            <p id="toc">In this post</p>
            <ol>{post.headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
          </nav>
        )}
        <div className="prose" onClick={copyCode}>
          {post.parts.map((part, i) => part.pictures
            ? <Gallery key={i} pictures={part.pictures} label="Pictures" />
            : <div key={i} dangerouslySetInnerHTML={{ __html: part.html }} />)}
        </div>
      </article>
      {more.length > 0 && (
        <section className="section wrap">
          <div className="section-head"><h2>Read next</h2></div>
          <ul className="post-grid">{more.map((other) => <li key={other.slug}><PostCard post={other} /></li>)}</ul>
        </section>
      )}
    </Layout>
  )
}
