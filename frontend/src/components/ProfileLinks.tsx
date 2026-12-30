import { allChannels } from '../data/channels'
import { profile } from '../data/profile'
import { Arrow } from './Arrow'

const links = [...allChannels, { name: 'Résumé', url: profile.resumeUrl }].filter((link) => link.url)

export function ProfileLinks({ only }: { only?: string[] }) {
  return (
    <ul className="profile-links">
      {links.filter((link) => !only || only.includes(link.name)).map((link) => (
        <li key={link.name}><a href={link.url} rel="me noopener">{link.name}<Arrow /></a></li>
      ))}
    </ul>
  )
}
