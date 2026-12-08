import { profile, socials, stats } from '../data/profile';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section id="top" className="hero on-brand" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {profile.role} · Full stack · Cloud
          </p>
          <h1 id="hero-title">
            Hi, I’m <span className="hero-name">{profile.name}</span>.
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              Get in touch
              <Icon name="arrow-right" size={18} />
            </a>
            <a href="/resume.pdf" className="button button-ghost" download>
              <Icon name="download" size={18} />
              Download résumé
              <span className="visually-hidden">(PDF)</span>
            </a>
          </div>

          <ul className="hero-socials" aria-label="Profiles">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="icon-button"
                  aria-label={social.label}
                  title={social.label}
                  {...(social.icon !== 'mail' && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <Icon name={social.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-card" data-reveal>
          <div className="avatar">
            {profile.photo ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={160} height={160} />
            ) : (
              <span aria-hidden="true">{profile.initials}</span>
            )}
          </div>
          <dl className="stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
