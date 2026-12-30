import { ProfileLinks } from '../components/ProfileLinks'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Let’s build something meaningful.</h2>
        <p>For engineering conversations, collaboration or interesting opportunities, feel free to reach out.</p>
        <a className="button primary hello" href={`mailto:${profile.email}`}>Say hello</a>
        <ProfileLinks />
      </div>
    </section>
  )
}
