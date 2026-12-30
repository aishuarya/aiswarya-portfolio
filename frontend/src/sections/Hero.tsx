import { PixelName } from '../components/PixelName'
import { ProfileLinks } from '../components/ProfileLinks'
import { Terminal } from '../components/Terminal'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <PixelName />
        <div>
          <p className="tagline">{profile.tagline}</p>
          <p>{profile.summary}</p>
          <div className="actions">
            <a className="button primary" href="#work">See how I work</a>
            <a className="button" href="#contact">Get in touch</a>
          </div>
          <ProfileLinks only={['GitHub', 'LinkedIn', 'YouTube', 'Instagram', 'Résumé']} />
        </div>
        <Terminal />
      </div>
    </section>
  )
}
