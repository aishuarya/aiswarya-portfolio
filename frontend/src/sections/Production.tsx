import { Arrow } from '../components/Arrow'
import { Carousel } from '../components/Carousel'
import { copyCode } from '../components/copyCode'
import { Gallery } from '../components/Gallery'
import { products } from '../data/production'

/** Every project in content/production.json, drawn with this one card. */
export function Production() {
  if (!products.length) return null
  return (
    <section className="section wrap" id="production">
      <div className="section-head"><h2>Production</h2></div>
      <Carousel label="Production projects" className="products">{products.map((product) => (
        <article className="product" key={product.name}>
          <div className="featured">
            {product.pictures && <Gallery pictures={product.pictures} label={`Pictures of ${product.name}`} />}
            <div>
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              {product.features && (
                <dl className="answers">{product.features.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.about}</dd></div>)}</dl>
              )}
              <div className="actions">
                {product.link && <a className="button primary" href={product.link}>{product.button ?? 'Open it'}<Arrow /></a>}
                {product.code && <a className="button" href={product.code}>View the code<Arrow /></a>}
              </div>
            </div>
          </div>
          {product.packages.length > 0 && <ul className="packages" onClick={copyCode}>
            {product.packages.map((item) => (
              <li key={item.registry}>
                <h4>{item.registry} {item.version ? <span className="mono">{item.version}</span> : <span className="tag">Not published yet</span>}</h4>
                <div className="code"><button type="button">Copy</button><pre tabIndex={0}><code>{item.snippet}</code></pre></div>
                {item.link && <a href={item.link}>Open on {item.registry}<Arrow /></a>}
              </li>
            ))}
          </ul>}
        </article>
      ))}</Carousel>
    </section>
  )
}
