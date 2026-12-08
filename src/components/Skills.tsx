import { skillGroups } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills"
          eyebrow="Skills"
          title="Tools of the trade"
          intro="A broad toolkit, centred on TypeScript, React and Node.js."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="card skill-card" data-reveal>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="chips" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
