import { motion } from 'framer-motion';
import { GraduationCap, BrainCircuit, Code, Briefcase, Target } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import './About.css';

const iconMap = [GraduationCap, BrainCircuit, Code, Briefcase, Target];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">About Me</span>
          <h2 className="section-title">
            Engineering <span className="gradient-text">Intelligent Systems</span> &amp; Reliable Code
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="glass-card about-bio-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="about-bio-accent-line" />
            <div className="about-paragraphs">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-highlights-col"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            {aboutData.highlights.map((item, idx) => {
              const Icon = iconMap[idx % iconMap.length];
              return (
                <motion.div
                  key={item.label}
                  className={`glass-card about-highlight-card accent-${item.accent}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                >
                  <div className={`highlight-icon-box icon-${item.accent}`}>
                    <Icon size={20} />
                  </div>
                  <div className="highlight-body">
                    <span className="highlight-label">{item.label}</span>
                    <h3 className="highlight-value">{item.value}</h3>
                    <p className="highlight-subvalue">{item.subvalue}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
