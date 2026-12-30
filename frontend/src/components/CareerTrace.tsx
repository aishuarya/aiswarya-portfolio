import type { CSSProperties } from 'react'
import { experience } from '../data/experience'
import { BUILD_DATE } from '../data/site'

// Jobs drawn the way a tracing tool draws a request: one span per company, oldest first.
const now = Number(BUILD_DATE.slice(0, 4)) + Number(BUILD_DATE.slice(5, 7)) / 12
const spans = [...experience].sort((a, b) => a.start - b.start)
const first = Math.floor(spans[0].start)
const total = now - first
const percent = (years: number) => `${((years / total) * 100).toFixed(2)}%`
const years = Array.from({ length: Math.ceil(total) }, (_, i) => first + i)

export function CareerTrace() {
  return (
    <figure className="trace">
      <figcaption>
        <b>Career trace</b>
        <span>{spans.length} companies since {first}, drawn to the year. Select one for the details.</span>
      </figcaption>
      <div className="trace-axis" aria-hidden="true">
        {years.map((year) => <span key={year} style={{ left: percent(year - first) }}>{year}</span>)}
      </div>
      <ol style={{ '--year': percent(1) } as CSSProperties}>
        {spans.map((job, i) => {
          const end = job.end ?? now
          const style = { '--x': percent(job.start - first), '--w': percent(end - job.start), '--i': i } as CSSProperties
          return (
            <li key={job.id}>
              <a href={`#${job.id}`} style={style} className={job.end ? undefined : 'current'}>
                <span className="trace-label"><b>{job.company}</b> <span>{job.role}</span></span>
                <span className="trace-lane">
                  <span className={job.openStart ? 'bar open-start' : 'bar'} />
                  <span className={job.start - first > total * 0.5 ? 'when before' : 'when'}>{job.period}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
