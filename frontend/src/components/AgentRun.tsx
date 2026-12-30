import type { CSSProperties } from 'react'
import { show } from '../data/channels'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { featured } from '../data/projects'
import { content } from '../services/content'

const names = [featured.title, ...content.projects.filter((p) => p.name !== featured.repo && p.name !== 'YouTubeTranscriptApi').map((p) => p.name)]
const latest = content.articles[0]

const since = Math.min(...experience.map((job) => job.start))

const calls = [
  { call: 'get_day_job()', result: 'Backend services on Kubernetes: performance testing, FMEA, deployments and Jenkins pipelines', href: '#work' },
  { call: 'get_experience()', result: `${experience.length} companies since ${since}, now on a banking platform handling 60M+ transactions a day`, href: '#experience' },
  { call: 'get_personal_projects()', result: `AI apps: ${names.slice(0, 3).join(', ')}`, href: '#ai' },
  { call: 'get_articles()', result: `${content.articles.length} recent articles${latest ? `. Latest: ${latest.title}` : ''}`, href: '#articles' },
  { call: 'get_videos()', result: `${show.name} on ${show.links.map((link) => link.name).join(' and ')}`, href: '#channels' },
]

/** The hero picture: what an AI agent would find on this page. Every line links to its section. */
export function AgentRun() {
  return (
    <figure className="run">
      <figcaption>If you asked an agent about me</figcaption>
      <p className="run-ask">What does {profile.name} do?</p>
      <ol>
        {calls.map((step, i) => (
          <li key={step.call} style={{ '--i': i } as CSSProperties}>
            <a href={step.href}>
              <code>{step.call}</code>
              <span>{step.result}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="run-answer">A backend engineer who takes services all the way to production, and builds with AI after hours.</p>
    </figure>
  )
}
