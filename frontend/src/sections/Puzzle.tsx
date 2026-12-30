import { useState } from 'react'
import { PodTable } from '../components/PodTable'
import { puzzle } from '../data/puzzle'

const ids = ['x4k2p', 'm9wd7', 'q2zt5']

export function Puzzle() {
  const [tried, setTried] = useState<number[]>([])
  const last = tried.length ? puzzle.choices[tried[tried.length - 1]] : undefined
  const pods = (last?.pods ?? [{ status: puzzle.status, restarts: puzzle.restarts }]).map((pod, i) => ({ name: `${puzzle.service}-${ids[i]}`, ...pod }))

  return (
    <section className="section wrap puzzle" id="puzzle">
      <div>
        <h2>{puzzle.title}</h2>
        <p>{puzzle.intro}</p>
      </div>
      <div className="window">
        <p><span>$</span> kubectl get pods</p>
        <PodTable pods={pods} />
        {!last?.solved && (
          <>
            <p><span>$</span> kubectl describe pod {pods[0].name}</p>
            <dl>{puzzle.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          </>
        )}
      </div>
      <div>
        <div className="choices" role="group" aria-label="What would you do?">
          {puzzle.choices.map((choice, i) => (
            <button key={choice.label} type="button" disabled={last?.solved || tried.includes(i)} className={last?.solved && choice === last ? 'right' : undefined} onClick={() => setTried([...tried, i])}>
              {choice.label}
            </button>
          ))}
        </div>
        <div role="status" className="result">
          {last && <p>{last.result}</p>}
          {last?.solved && <p>Solved in {tried.length} {tried.length === 1 ? 'try' : 'tries'}. <button type="button" onClick={() => setTried([])}>Play again</button></p>}
        </div>
      </div>
    </section>
  )
}
