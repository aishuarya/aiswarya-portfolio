import { formatDate } from '../lib/format'
import type { Entry } from '../lib/articles'
import { Arrow } from './Arrow'

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="entries">
      {entries.map((entry) => (
        <li key={entry.href}>
          <a href={entry.href}>
            <p className="mono">
              {entry.date && <time dateTime={entry.date}>{formatDate(entry.date)}</time>}
              <span>{entry.source}</span>
              {entry.draft && <span className="tag">Draft</span>}
            </p>
            <div>
              <h3>{entry.title}</h3>
              {entry.summary && <p>{entry.summary}</p>}
            </div>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  )
}
