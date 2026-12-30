import { Arrow } from '../components/Arrow'
import { EntryList } from '../components/EntryList'
import { Gallery } from '../components/Gallery'
import { profile } from '../data/profile'
import { featured, repoNotes } from '../data/projects'
import { allArticles, isAboutAi } from '../lib/articles'
import { content, getArticles, getProjects, useLatest } from '../services/content'

export function AiProjects() {
  const more = useLatest(content.projects, getProjects).filter((p) => p.name !== featured.repo).slice(0, 6)
  const notes = allArticles(useLatest(content.articles, getArticles)).filter(isAboutAi).slice(0, 3)

  return (
    <section className="section wrap" id="ai">
      <div className="section-head">
        <h2>AI, in my personal time</h2>
        <a href={`${profile.github}?tab=repositories`}>All repositories<Arrow /></a>
      </div>
      <article className="featured">
        <Gallery pictures={featured.pictures} label={`Pictures of ${featured.title}`} />
        <div>
          <h3>{featured.title}</h3>
          <dl className="answers">
            <div><dt>The problem</dt><dd>{featured.problem}</dd></div>
            <div><dt>What I built</dt><dd>{featured.built}</dd></div>
            <div><dt>Where it runs</dt><dd>{featured.platform}</dd></div>
          </dl>
          <a className="button" href={`${profile.github}/${featured.repo}`}>View the code<Arrow /></a>
        </div>
      </article>
      {more.length > 0 && <ul className="cards">
        {more.map((project) => (
          <li key={project.id}>
            <a href={project.html_url}>
              <h3>{project.name}<Arrow /></h3>
              <p>{project.description || repoNotes[project.name]}</p>
              {project.language && <span className="mono">{project.language}</span>}
            </a>
          </li>
        ))}
      </ul>}
      {notes.length > 0 && (
        <div className="ai-notes">
          <h3>What I’m learning about agents</h3>
          <EntryList entries={notes} />
        </div>
      )}
    </section>
  )
}
