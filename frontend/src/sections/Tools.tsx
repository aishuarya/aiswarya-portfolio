import { ToolCarousel } from '../components/ToolCarousel'
import { tools } from '../data/tools'

export function Tools() {
  if (!tools.length) return null
  return (
    <section className="section wrap" id="tools">
      <div className="section-head"><h2>Tools</h2></div>
      <ToolCarousel />
    </section>
  )
}
