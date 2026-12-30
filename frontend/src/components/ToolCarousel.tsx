import { tools } from '../data/tools'
import { Arrow } from './Arrow'
import { Carousel } from './Carousel'
import { Gallery } from './Gallery'

/** Every tool in content/tools.json, drawn with this one template. */
export function ToolCarousel() {
  return (
    <Carousel label="Tools" className="tools">
      {tools.map((tool) => (
        <article className="tool" key={tool.name}>
          <div>
            {tool.tags && <p className="mono">{tool.tags.join(', ')}</p>}
            <h3>{tool.name}</h3>
            <p>{tool.summary}</p>
            {tool.link
              ? <a className="button" href={tool.link}>{tool.button ?? 'Open the tool'}<Arrow /></a>
              : <span className="tag">Planned</span>}
          </div>
          <div>
            {tool.pictures && <Gallery pictures={tool.pictures} label={`Pictures of ${tool.name}`} />}
            {tool.features && (
              <dl>{tool.features.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.about}</dd></div>)}</dl>
            )}
          </div>
        </article>
      ))}
    </Carousel>
  )
}
