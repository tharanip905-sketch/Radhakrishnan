import { motion } from 'framer-motion';
import { Briefcase, Calendar, FolderGit2, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Industry Experience</span>
          <h2 className="section-title">
            Internship <span className="gradient-text">Timeline</span>
          </h2>
        </motion.div>

        <div className="timeline-wrapper">
          <div className="timeline-rail" aria-hidden="true" />

          {experienceData.map((exp, idx) => (
            <motion.div
              key={exp.company}
              className="timeline-entry"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.1, duration: 0.55 }}
            >
              <div className="timeline-node node-crimson" aria-hidden="true">
                <Briefcase size={17} />
              </div>

              <Tilt3DCard className="timeline-card" intensity={5}>
                <div className="timeline-card-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>

                  <div className="exp-badges">
                    <span className="exp-date-badge">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                    <span className="exp-project-badge">
                      <FolderGit2 size={14} />
                      {exp.project}
                    </span>
                  </div>
                </div>

                <ul className="exp-responsibilities">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="exp-resp-item">
                      <CheckCircle2 size={16} className="exp-resp-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
