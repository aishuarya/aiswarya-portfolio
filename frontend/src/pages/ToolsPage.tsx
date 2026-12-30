import { Layout } from '../components/Layout'
import { ToolCarousel } from '../components/ToolCarousel'

export function ToolsPage() {
  return (
    <Layout>
      <section className="page wrap">
        <h1>Tools</h1>
        <p>Small things I’ve made that you can use yourself.</p>
        <ToolCarousel />
      </section>
    </Layout>
  )
}
