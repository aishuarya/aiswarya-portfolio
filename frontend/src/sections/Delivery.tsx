import type { CSSProperties } from 'react'
import { delivery } from '../data/delivery'

export function Delivery() {
  return (
    <section className="section wrap" id="work">
      <div className="section-head"><h2>{delivery.title}</h2></div>
      <ol className="stages">
        {delivery.stages.map((stage, i) => (
          <li key={stage.name} style={{ '--i': i } as CSSProperties}>
            <h3>{stage.name}</h3>
            <p>{stage.text}</p>
            <p className="mono">{stage.tools}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
