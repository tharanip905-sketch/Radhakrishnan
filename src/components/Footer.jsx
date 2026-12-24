import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a href="#home" className="footer-brand">
              <span className="brand-badge">
                <Terminal size={16} />
              </span>
              <span>
                Radhakrishnan <span className="brand-initial">V</span>
              </span>
            </a>
            <p className="footer-role-note">
              Computer Science &amp; Engineering Student • AI, ML &amp; Software Development
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon-btn"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">{personalInfo.footerText}</p>
        </div>
      </div>
    </footer>
  );
}
