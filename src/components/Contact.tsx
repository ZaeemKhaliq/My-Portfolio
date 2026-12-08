import { useEffect, useState } from 'react';
import { profile, socials } from '../data/profile';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel on-brand" data-reveal>
          <SectionHeading
            id="contact"
            eyebrow="Contact"
            title="Let’s build something together"
            intro="Have a role, project or idea in mind? My inbox is open: I’ll reply as soon as I can."
          />

          <div className="contact-email">
            <a href={`mailto:${profile.email}`} className="button button-primary button-lg">
              <Icon name="mail" size={20} />
              {profile.email}
            </a>
            <button type="button" className="button button-ghost" onClick={copyEmail}>
              <Icon name={copied ? 'check' : 'copy'} size={18} />
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <p className="visually-hidden" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </p>
          </div>

          <ul className="contact-links">
            {socials
              .filter((social) => social.icon !== 'mail')
              .map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <Icon name={social.icon} size={22} />
                    <span>
                      <strong>{social.label}</strong>
                      <span className="handle">{social.handle}</span>
                    </span>
                    <Icon name="external" size={16} className="contact-link-arrow" />
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
