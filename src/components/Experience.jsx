import { motion } from 'framer-motion';
import { Briefcase, Calendar, FolderGit2, CheckCircle2, Terminal } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Terminal Command Heading & Internship Overview */}
          <div className="split-left-col split-left-sticky">
            <CRTSectionHeader
              command="tail -f ./internship_cmac.log"
              kicker="Industry Experience"
              title="Internship"
              highlight="Experience"
              subtitle="Hands-on software engineering training at Eagle-HiTech Softclou Pvt Ltd, contributing functional modules to the CMAC software project within professional team deadlines."
              className="exp-header"
            />

            <CRTReveal delay={200}>
              <Tilt3DCard className="exp-summary-card" intensity={6}>
                <div className="exp-summary-badge">
                  <Terminal size={14} />
                  <span>CMAC PROJECT CONTRIBUTION</span>
                </div>
                <p className="exp-summary-text">
                  Designed and coded software components aligned with technical project
                  specifications while collaborating across team engineering workflows.
                </p>
              </Tilt3DCard>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: CRT Vertical Timeline with Animated Crimson Connector */}
          <div className="split-right-col timeline-wrapper">
            <motion.div
              className="timeline-rail"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />

            {experienceData.map((exp, idx) => (
              <CRTReveal key={exp.company} delay={220 + idx * 120} className="timeline-entry">
                <div className="timeline-node node-crimson" aria-hidden="true">
                  <Briefcase size={17} />
                </div>

                <Tilt3DCard className="timeline-card" intensity={5}>
                  <div className="timeline-crt-bar">
                    <span>[EXP_0{idx + 1}] // INTERNSHIP_RECORD</span>
                    <span className="crt-bar-status">VERIFIED</span>
                  </div>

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
                    {exp.responsibilities.map((item, rIdx) => (
                      <CRTReveal key={item} delay={280 + rIdx * 90} as="li" className="exp-resp-item">
                        <CheckCircle2 size={16} className="exp-resp-icon" />
                        <span>{item}</span>
                      </CRTReveal>
                    ))}
                  </ul>
                </Tilt3DCard>
              </CRTReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
