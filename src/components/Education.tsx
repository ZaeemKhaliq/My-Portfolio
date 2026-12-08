import { education } from '../data/profile';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="section section-alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education" eyebrow="Education" title="Academic background" />
        <ol className="education-list">
          {education.map((item) => (
            <li key={item.degree} className="card education-card" data-reveal>
              <span className="role-icon" aria-hidden="true">
                <Icon name="graduation" size={22} />
              </span>
              <div>
                <h3>{item.degree}</h3>
                <p className="institution">{item.institution}</p>
                <p className="education-meta">
                  <span>{item.period}</span>
                  <span className="badge">{item.result}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
