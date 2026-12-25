import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Calendar, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Education Introduction & Summary */}
          <motion.div
            className="split-left-col split-left-sticky"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-header edu-header">
              <span className="section-kicker">Academic Background</span>
              <h2 className="section-title">
                Education <span className="gradient-text">Milestones</span>
              </h2>
              <p className="section-subtitle">
                Academic journey across Computer Science and Engineering at Paavai College of
                Engineering and foundational schooling at Paramveer Hi-Tech Matric Hr. Sec. School.
              </p>
            </div>

            <Tilt3DCard className="edu-summary-card" intensity={6}>
              <div className="edu-summary-badge">
                <BookOpen size={14} />
                <span>Undergraduate Focus</span>
              </div>
              <p className="edu-summary-text">
                B.E. Computer Science and Engineering (2023–2027) • Current CGPA: 7.79 • Strong
                foundation in programming, algorithms, and applied Machine Learning.
              </p>
            </Tilt3DCard>
          </motion.div>

          {/* RIGHT CONTENT: Vertical Timeline & Education Cards (Below on Mobile) */}
          <div className="split-right-col edu-timeline">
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
                <div className="edu-node" aria-hidden="true">
                  <GraduationCap size={17} />
                </div>

                <Tilt3DCard className="edu-card" intensity={6}>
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

                    <div className="edu-score-box">
                      <div className="score-label">
                        <Award size={14} />
                        <span>{edu.scoreLabel}</span>
                      </div>
                      <div className="score-value">{edu.scoreValue}</div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
