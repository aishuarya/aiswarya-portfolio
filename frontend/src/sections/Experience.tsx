import { CareerTrace } from '../components/CareerTrace'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section className="section wrap" id="experience">
      <div className="section-head"><h2>Experience</h2></div>
      <CareerTrace />
      {experience.map((job) => (
        <article className="job" id={job.id} key={job.id}>
          <header>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
            <p className="mono">{job.period}</p>
            {job.metric && <p className="metric"><b>{job.metric.value}</b> {job.metric.label}</p>}
          </header>
          <ul>{job.summary.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}
    </section>
  )
}
