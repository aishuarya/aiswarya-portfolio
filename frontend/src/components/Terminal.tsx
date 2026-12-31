import { useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { allChannels } from '../data/channels'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { products } from '../data/production'
import { featured } from '../data/projects'
import { puzzle } from '../data/puzzle'
import { skillGroups } from '../data/skills'
import { tools } from '../data/tools'
import { content } from '../services/content'
import { PodTable } from './PodTable'

type Command = { about: string; run: () => ReactNode }

const list = (rows: [ReactNode, ReactNode][]) => <dl>{rows.map(([name, about], i) => <div key={i}><dt>{name}</dt><dd>{about}</dd></div>)}</dl>

/** What visitors can type. Answers come from the same files as the rest of the site. To add one, add an entry. */
const commands: Record<string, Command> = {
  whoami: {
    about: 'Who this is',
    run: () => <p>{profile.name}, {profile.jobTitle} in {profile.location}. A backend engineer by day, building AI agents after hours.</p>,
  },
  skills: { about: 'What I work with', run: () => list(skillGroups.map((group) => [group.title, group.skills.join(', ')])) },
  experience: { about: 'Where I have worked', run: () => list(experience.map((job) => [<a href={`#${job.id}`}>{job.company}</a>, `${job.role}, ${job.period}`])) },
  projects: {
    about: 'What I have built',
    run: () => list([
      ...products.map((p): [ReactNode, ReactNode] => [<a href="#production">{p.name}</a>, p.summary]),
      [<a href="#ai">{featured.title}</a>, featured.problem],
      ...content.projects.filter((p) => p.name !== featured.repo).map((p): [ReactNode, ReactNode] => [<a href={p.html_url}>{p.name}</a>, p.language]),
    ]),
  },
  tools: { about: 'Tools you can use', run: () => list(tools.map((tool) => [tool.link ? <a href={tool.link}>{tool.name}</a> : tool.name, tool.summary])) },
  articles: { about: 'What I wrote lately', run: () => <ul>{content.articles.slice(0, 4).map((a) => <li key={a.url}><a href={a.url}>{a.title}</a></li>)}</ul> },
  contact: {
    about: 'How to reach me',
    run: () => <p><a href={`mailto:${profile.email}`}>Say hello</a>{allChannels.map((c) => <span key={c.name}>, <a href={c.url}>{c.name}</a></span>)}</p>,
  },
  'kubectl get pods': {
    about: 'Something is broken here',
    run: () => (
      <>
        <PodTable pods={[{ name: 'portfolio', status: 'Running', restarts: 0 }, { name: puzzle.service, status: puzzle.status, restarts: puzzle.restarts }]} />
        <p>The {puzzle.service} service needs help. <a href="#puzzle">Can you fix it?</a></p>
      </>
    ),
  },
  help: {
    about: 'Every command',
    run: () => list([...Object.entries(commands).map(([name, { about }]): [ReactNode, ReactNode] => [name, about]), ['clear', 'Empty the screen']]),
  },
}
const buttons = ['help', 'skills', 'projects', 'experience', 'contact', 'kubectl get pods']

export function Terminal() {
  const [lines, setLines] = useState(['whoami'])
  const [typed, setTyped] = useState('')
  const [back, setBack] = useState(0) // how far up the history the arrow keys have gone
  const history = useRef<string[]>([])
  const screen = useRef<HTMLDivElement>(null)

  // Shows the newest command and the start of its answer.
  useLayoutEffect(() => {
    const newest = screen.current!.lastElementChild as HTMLElement | null
    if (newest && lines.length > 1) screen.current!.scrollTop = newest.offsetTop - 16
  }, [lines])

  const run = (text: string) => {
    const command = text.trim().toLowerCase().replace(/\s+/g, ' ')
    setTyped('')
    setBack(0)
    if (!command) return
    history.current.push(command)
    setLines(command === 'clear' ? [] : [...lines.slice(-30), command])
  }
  const submit = (event: FormEvent) => { event.preventDefault(); run(typed) }
  const recall = (event: KeyboardEvent) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const to = Math.min(history.current.length, Math.max(0, back + step))
    setBack(to)
    setTyped(to ? history.current[history.current.length - to] : '')
  }

  return (
    <div className="terminal" role="group" aria-label="Terminal about me">
      <div className="screen" ref={screen} role="log" tabIndex={0} aria-label="Answers">
        {lines.map((line, i) => (
          <div key={i} className={i === 0 && line === 'whoami' ? 'intro' : undefined}>
            <p className="command"><span>$ </span><b>{line}</b></p>
            {Object.keys(commands).includes(line) ? commands[line].run() : <p>{line}: command not found. Type help to see what works.</p>}
          </div>
        ))}
      </div>
      <form onSubmit={submit}>
        <span aria-hidden="true">$</span>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={recall} aria-label="Type a command" placeholder="type a command, such as help" autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="go" />
      </form>
      <div className="keys" role="group" aria-label="Commands to try">
        {buttons.map((name) => <button key={name} type="button" onClick={() => run(name)}>{name}</button>)}
      </div>
    </div>
  )
}
