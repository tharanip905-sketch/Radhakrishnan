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
  UserCheck,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTTypewriter from './CRTTypewriter';
import './Hero.css';

export default function Hero({ onDownloadResume, introDone = true }) {
  const show = introDone;

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <motion.div
            className="hero-status-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.05, duration: 0.4 }}
          >
            <span className="status-pulse-dot" />
            <Sparkles size={14} className="status-sparkle" />
            <span>SYS_STATUS: OPEN FOR INTERNSHIPS &amp; ROLES</span>
          </motion.div>

          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.14, duration: 0.45 }}
          >
            Hi, I&apos;m{' '}
            <span className="hero-name-highlight">
              <CRTTypewriter text="Radhakrishnan V." active={show} speed={38} delay={180} />
            </span>
          </motion.h1>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.35, duration: 0.45 }}
          >
            <CRTTypewriter
              text={personalInfo.role}
              active={show}
              speed={16}
              delay={750}
              showCursor={false}
            />
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.55, duration: 0.48 }}
          >
            {personalInfo.tagline}
          </motion.p>

          <div className="hero-cta-group">
            <motion.a
              href="#projects"
              className="btn btn-primary"
              initial={{ opacity: 0, y: 14 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.65, duration: 0.38 }}
            >
              <span>View Projects</span>
              <ArrowRight size={17} />
            </motion.a>
            <motion.button
              type="button"
              onClick={onDownloadResume}
              className="btn btn-crimson-glass"
              initial={{ opacity: 0, y: 14 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.75, duration: 0.38 }}
            >
              <Download size={17} />
              <span>Download Resume</span>
            </motion.button>
            <motion.a
              href="#contact"
              className="btn btn-crimson-outline"
              initial={{ opacity: 0, y: 14 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ delay: 0.85, duration: 0.38 }}
            >
              <Mail size={17} />
              <span>Contact Me</span>
            </motion.a>
          </div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={show ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.94, duration: 0.42 }}
          >
            <span className="hero-socials-label">Uplink:</span>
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
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95, y: 22 }}
          animate={show ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 22 }}
          transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="dev-hud-container">
            <div className="hud-orbit hud-orbit-primary" aria-hidden="true" />
            <div className="hud-orbit hud-orbit-deep" aria-hidden="true" />
            <div className="hud-ring-outer" aria-hidden="true" />
            <div className="hud-backplate" aria-hidden="true" />

            {/* Floating 3D Profile Frame + Holographic Developer Illustration */}
            <motion.div
              className="floating-profile-frame"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="profile-crest-3d" aria-hidden="true">
                <svg viewBox="0 0 64 64" className="dev-illustration-svg">
                  <defs>
                    <linearGradient id="crimsonAvatarGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FF1744" />
                      <stop offset="55%" stopColor="#DC143C" />
                      <stop offset="100%" stopColor="#8B0000" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="32,4 58,18 58,46 32,60 6,46 6,18"
                    fill="rgba(18,4,8,0.92)"
                    stroke="url(#crimsonAvatarGrad)"
                    strokeWidth="2.2"
                  />
                  <circle cx="32" cy="24" r="8" fill="none" stroke="#FF1744" strokeWidth="2" />
                  <path
                    d="M18 46 C20 36, 44 36, 46 46"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13 24 L18 28 L13 32 M51 24 L46 28 L51 32"
                    fill="none"
                    stroke="#FF1744"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="profile-frame-meta">
                <span className="profile-frame-name">Radhakrishnan V</span>
                <span className="profile-frame-sub">
                  <UserCheck size={12} />
                  B.E. CSE • Paavai College
                </span>
              </div>
              <span className="profile-live-chip">RV // CRT</span>
            </motion.div>

            <Tilt3DCard className="dev-terminal-card" intensity={9}>
              <div className="terminal-topbar">
                <div className="terminal-dots">
                  <span className="dot-crimson" />
                  <span className="dot-dark-red" />
                  <span className="dot-silver" />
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
                <div className="hud-pill">
                  <Cpu size={14} />
                  <span>Supervised ML Pipelines</span>
                </div>
                <div className="hud-pill">
                  <Code2 size={14} />
                  <span>Python &amp; Java Engineering</span>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
