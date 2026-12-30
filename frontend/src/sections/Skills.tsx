import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section className="section wrap" id="skills">
      <div className="section-head"><h2>Skills</h2></div>
      <dl className="skills">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            {group.skills.map((skill) => <dd key={skill}>{skill}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  )
}
