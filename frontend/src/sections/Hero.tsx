import { AgentRun } from '../components/AgentRun'
import { ProfileLinks } from '../components/ProfileLinks'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>{profile.name}</h1>
        <div>
          <p className="tagline">{profile.tagline}</p>
          <p>{profile.summary}</p>
          <div className="actions">
            <a className="button primary" href="#work">See how I work</a>
            <a className="button" href="#contact">Get in touch</a>
          </div>
          <ProfileLinks only={['GitHub', 'LinkedIn', 'YouTube', 'Instagram', 'Résumé']} />
        </div>
        <AgentRun />
      </div>
    </section>
  )
}
