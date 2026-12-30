import { Arrow } from '../components/Arrow'
import { Carousel } from '../components/Carousel'
import { PostCard } from '../components/PostCard'
import { posts } from '../lib/posts'

export function Posts() {
  if (!posts.length) return null
  return (
    <section className="section wrap" id="posts">
      <div className="section-head">
        <h2>Posts and docs</h2>
        <a href="/posts">Browse all {posts.length}<Arrow /></a>
      </div>
      <Carousel label="Posts and docs" className="posts">
        {posts.slice(0, 9).map((post) => <PostCard key={post.slug} post={post} />)}
      </Carousel>
    </section>
  )
}
