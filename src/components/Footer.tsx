import { profile } from '../data/profile';
import { Icon } from './Icon';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}. Built with React, TypeScript and Vite.
        </p>
        <a href="#top" className="text-link">
          Back to top
          <Icon name="arrow-up" size={16} />
        </a>
      </div>
    </footer>
  );
}
