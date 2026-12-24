import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Calendar } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Academic Background</span>
          <h2 className="section-title">
            Education <span className="gradient-text">Milestones</span>
          </h2>
        </motion.div>

        <div className="edu-timeline">
          <div className="edu-rail" aria-hidden="true" />

          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              className="edu-entry"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <div className={`edu-node edu-node-${edu.accent}`} aria-hidden="true">
                <GraduationCap size={17} />
              </div>

              <div className={`glass-card edu-card edu-accent-${edu.accent}`}>
                <div className="edu-card-main">
                  <div className="edu-info">
                    <span className="edu-status">{edu.status}</span>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-institution">{edu.institution}</p>
                    <div className="edu-meta-row">
                      <span className="edu-meta-item">
                        <MapPin size={14} />
                        {edu.location}
                      </span>
                      <span className="edu-meta-item">
                        <Calendar size={14} />
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <div className={`edu-score-box score-${edu.accent}`}>
                    <div className="score-label">
                      <Award size={14} />
                      <span>{edu.scoreLabel}</span>
                    </div>
                    <div className="score-value">{edu.scoreValue}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
