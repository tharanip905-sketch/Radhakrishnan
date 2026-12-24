import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Cpu,
  Code2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ onDownloadResume }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-status-pill"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.45 }}
          >
            <span className="status-pulse-dot" />
            <Sparkles size={14} className="status-sparkle" />
            <span>Open to Internships &amp; Entry-Level Roles</span>
          </motion.div>

          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
          >
            Hi, I&apos;m <span className="hero-name-highlight">Radhakrishnan V</span>
          </motion.h1>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.55 }}
          >
            {personalInfo.role}
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.55 }}
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
          >
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
            <button type="button" onClick={onDownloadResume} className="btn btn-neon-blue">
              <Download size={17} />
              <span>Download Resume</span>
            </button>
            <a href="#contact" className="btn btn-neon-red">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.52, duration: 0.55 }}
          >
            <span className="hero-socials-label">Connect:</span>
            <div className="hero-social-icons">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="social-icon-btn"
                aria-label="Send Email"
                title={personalInfo.email}
              >
                <Mail size={19} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="dev-hud-container">
            <div className="hud-orbit hud-orbit-red" aria-hidden="true" />
            <div className="hud-orbit hud-orbit-blue" aria-hidden="true" />

            <div className="glass-card dev-terminal-card">
              <div className="terminal-topbar">
                <div className="terminal-dots">
                  <span className="dot-red" />
                  <span className="dot-amber" />
                  <span className="dot-blue" />
                </div>
                <span className="terminal-filename">
                  <Terminal size={13} />
                  developer_profile.py
                </span>
                <span className="terminal-badge">AI / ML</span>
              </div>

              <div className="terminal-body">
                <div className="code-line">
                  <span className="code-ln">01</span>
                  <span>
                    <span className="tok-kw">class</span>{' '}
                    <span className="tok-cls">DeveloperProfile</span>:
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">02</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">name</span> ={' '}
                    <span className="tok-str">&quot;Radhakrishnan V&quot;</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">03</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">degree</span> ={' '}
                    <span className="tok-str">&quot;B.E. CSE (2023–2027)&quot;</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">04</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">languages</span> = [
                    <span className="tok-str">&quot;Python&quot;</span>,{' '}
                    <span className="tok-str">&quot;Java&quot;</span>]
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">05</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">ml_stack</span> = [
                    <span className="tok-str">&quot;Scikit-learn&quot;</span>,{' '}
                    <span className="tok-str">&quot;Pandas&quot;</span>,{' '}
                    <span className="tok-str">&quot;NumPy&quot;</span>]
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">06</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">focus</span> = [
                    <span className="tok-str">&quot;AI&quot;</span>,{' '}
                    <span className="tok-str">&quot;Machine Learning&quot;</span>,{' '}
                    <span className="tok-str">&quot;Computer Vision&quot;</span>]
                  </span>
                </div>
                <div className="code-line">
                  <span className="code-ln">07</span>
                  <span>
                    &nbsp;&nbsp;<span className="tok-attr">internship</span> ={' '}
                    <span className="tok-str">&quot;Eagle-HiTech Softclou (CMAC)&quot;</span>
                  </span>
                </div>
              </div>

              <div className="terminal-footer-pills">
                <div className="hud-pill hud-pill-red">
                  <Cpu size={14} />
                  <span>Supervised ML Pipelines</span>
                </div>
                <div className="hud-pill hud-pill-blue">
                  <Code2 size={14} />
                  <span>Python &amp; Java Engineering</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
