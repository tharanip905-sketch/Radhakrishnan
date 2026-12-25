import { motion } from 'framer-motion';
import { GraduationCap, BrainCircuit, Code, Briefcase, Target } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './About.css';

const iconMap = [GraduationCap, BrainCircuit, Code, Briefcase, Target];

export default function About() {
  return (
    <section id="about" className="section section-alt">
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
            className="about-layered-stage"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="about-depth-backplate" aria-hidden="true" />
            <Tilt3DCard className="about-bio-card" intensity={5}>
              <div className="about-bio-accent-line" />
              <div className="about-paragraphs">
                {aboutData.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="about-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Tilt3DCard>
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
              const isPrimary = idx % 2 === 0;
              return (
                <Tilt3DCard
                  key={item.label}
                  className="about-highlight-card"
                  intensity={7}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                >
                  <div className={`highlight-icon-box ${isPrimary ? 'icon-crimson' : 'icon-dark-crimson'}`}>
                    <Icon size={20} />
                  </div>
                  <div className="highlight-body">
                    <span className="highlight-label">{item.label}</span>
                    <h3 className="highlight-value">{item.value}</h3>
                    <p className="highlight-subvalue">{item.subvalue}</p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
