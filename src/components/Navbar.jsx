import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, FileDown } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ activeSection, onDownloadResume, introDone = true }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      className={`navbar-wrapper ${isScrolled ? 'navbar-scrolled' : ''}`}
      initial={{ opacity: 0, y: -18 }}
      animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand" aria-label="Radhakrishnan V Home">
          <span className="brand-badge">
            <Terminal size={16} />
          </span>
          <span className="brand-text">
            Radhakrishnan <span className="brand-initial">V</span>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="nav-resume-btn"
            onClick={onDownloadResume}
            aria-label="Download Resume"
          >
            <FileDown size={15} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            <div className="container mobile-drawer-inner">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className={`mobile-nav-link ${activeSection === link.id ? 'mobile-nav-active' : ''}`}
                >
                  <span>{link.label}</span>
                  <span className="mobile-nav-dot" />
                </a>
              ))}
              <button
                type="button"
                className="btn btn-primary mobile-resume-btn"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
              >
                <FileDown size={17} />
                Download Resume
              </button>
              <p className="mobile-drawer-meta">{personalInfo.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
