import { experience } from '../data/profile';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="section section-alt" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience"
          eyebrow="Experience"
          title="Where I’ve worked"
          intro="Products I’ve built and shipped, from first commit to production monitoring."
        />

        {experience.map((role) => (
          <article key={role.company} className="role" aria-labelledby={`role-${role.start.iso}`}>
            <header className="role-header" data-reveal>
              <span className="role-icon" aria-hidden="true">
                <Icon name="briefcase" size={22} />
              </span>
              <div>
                <h3 id={`role-${role.start.iso}`}>
                  {role.title} <span className="at">@ {role.company}</span>
                </h3>
                <p className="role-period">
                  <time dateTime={role.start.iso}>{role.start.label}</time>
                  {' – '}
                  <time dateTime={role.end.iso}>{role.end.label}</time>
                </p>
              </div>
              {role.letterUrl && (
                <a
                  href={role.letterUrl}
                  className="text-link role-letter"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Experience letter
                  <Icon name="external" size={16} />
                  <span className="visually-hidden">(opens in a new tab)</span>
                </a>
              )}
            </header>

            <ol className="timeline">
              {role.projects.map((project) => (
                <li key={project.name} className="timeline-item" data-reveal>
                  <span className="timeline-dot" aria-hidden="true" />
                  <article className="card project-card">
                    <div className="project-top">
                      <h4>{project.name}</h4>
                      <span className="project-period">{project.period}</span>
                    </div>
                    <p className="project-summary">{project.summary}</p>
                    <p>{project.contribution}</p>
                    <ul className="tags" aria-label={`${project.name} technologies`}>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
