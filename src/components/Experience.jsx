import { motion } from 'framer-motion';
import { Briefcase, Calendar, FolderGit2, CheckCircle2, Terminal } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Experience Details & Overview */}
          <motion.div
            className="split-left-col split-left-sticky"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-header exp-header">
              <span className="section-kicker">Industry Experience</span>
              <h2 className="section-title">
                Internship <span className="gradient-text">Experience</span>
              </h2>
              <p className="section-subtitle">
                Hands-on software engineering training at Eagle-HiTech Softclou Pvt Ltd,
                contributing functional modules to the CMAC software project within professional
                team deadlines.
              </p>
            </div>

            <Tilt3DCard className="exp-summary-card" intensity={6}>
              <div className="exp-summary-badge">
                <Terminal size={14} />
                <span>CMAC Project Contribution</span>
              </div>
              <p className="exp-summary-text">
                Designed and coded software components aligned with technical project
                specifications while collaborating across team engineering workflows.
              </p>
            </Tilt3DCard>
          </motion.div>

          {/* RIGHT CONTENT: Vertical Timeline & 3D Experience Card (Below on Mobile) */}
          <div className="split-right-col timeline-wrapper">
            <div className="timeline-rail" aria-hidden="true" />

            {experienceData.map((exp, idx) => (
              <motion.div
                key={exp.company}
                className="timeline-entry"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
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
      </div>
    </section>
  );
}
