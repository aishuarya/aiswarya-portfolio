import { formatDate } from '../lib/format'
import { postPath, type Post } from '../lib/posts'
import { Arrow } from './Arrow'

/** The one card used for every post. The top shows its cover picture, or its first steps. */
export function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      {post.cover
        ? <img src={post.cover} alt="" loading="lazy" />
        : <ol>{post.headings.slice(0, 4).map((h) => <li key={h.id}>{h.text}</li>)}</ol>}
      <div>
        <p className="mono">{post.category}{post.draft && <span className="tag">Draft</span>}</p>
        <h3><a href={postPath(post)}>{post.title}</a></h3>
        <p>{post.summary}</p>
        <p className="mono"><span>{post.minutes} min read</span><time dateTime={post.date}>{formatDate(post.date)}</time><Arrow /></p>
      </div>
    </article>
  )
}
