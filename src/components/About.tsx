import { profile } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about" eyebrow="About" title="Engineering across the whole stack" />
        <div className="about-grid">
          <p className="about-summary" data-reveal>
            {profile.summary}
          </p>
          <div className="card focus-card" data-reveal>
            <h3>What I focus on</h3>
            <ul className="check-list">
              {profile.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
