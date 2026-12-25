import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Calendar, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Terminal Command Heading & Academic Summary */}
          <div className="split-left-col split-left-sticky">
            <CRTSectionHeader
              command="query ./education_records.db"
              kicker="Academic Background"
              title="Education"
              highlight="Milestones"
              subtitle="Academic journey across Computer Science and Engineering at Paavai College of Engineering and foundational schooling at Paramveer Hi-Tech Matric Hr. Sec. School."
              className="edu-header"
            />

            <CRTReveal delay={200}>
              <Tilt3DCard className="edu-summary-card" intensity={6}>
                <div className="edu-summary-badge">
                  <BookOpen size={14} />
                  <span>RECORDS_INDEXED: 0{educationData.length}</span>
                </div>
                <p className="edu-summary-text">
                  B.E. Computer Science and Engineering (2023–2027) • Current CGPA: 7.79 • Strong
                  foundation in programming, algorithms, and applied Machine Learning.
                </p>
              </Tilt3DCard>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: Terminal-Style Education Panels (Below on Mobile) */}
          <div className="split-right-col edu-timeline">
            <motion.div
              className="edu-rail"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />

            {educationData.map((edu, idx) => (
              <CRTReveal key={edu.degree} delay={200 + idx * 110} className="edu-entry">
                <div className="edu-node" aria-hidden="true">
                  <GraduationCap size={17} />
                </div>

                <Tilt3DCard className="edu-card" intensity={6}>
                  <div className="edu-terminal-bar">
                    <span>[REC_0{idx + 1}] // {edu.period}</span>
                    <span className="edu-bar-status">{edu.scoreLabel}: {edu.scoreValue}</span>
                  </div>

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
              </CRTReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
