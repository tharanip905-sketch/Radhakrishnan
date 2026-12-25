import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Layers, CheckCircle2, ChevronDown, ChevronUp, Cpu, Eye, Workflow } from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './Projects.css';

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleCaseStudy = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Terminal Command Heading, Intro & Pipeline Summary */}
          <div className="split-left-col split-left-sticky">
            <CRTSectionHeader
              command="./run_projects.sh --ml"
              kicker="Featured Work"
              title="Machine Learning"
              highlight="Projects"
              subtitle="End-to-end supervised machine learning pipelines built with clean preprocessing, exploratory data analysis, feature selection, and multi-model evaluation."
              className="projects-header"
            />

            <CRTReveal delay={200}>
              <Tilt3DCard className="projects-overview-card" intensity={6}>
                <div className="overview-badge">
                  <Workflow size={14} />
                  <span>ML Engineering Workflow</span>
                </div>
                <p className="overview-text">
                  Each project transforms raw structured datasets into tested predictive systems
                  using Python, Scikit-learn, Pandas, NumPy, and Matplotlib.
                </p>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson-glass overview-gh-btn"
                >
                  <Github size={17} />
                  <span>Explore GitHub Profile</span>
                </a>
              </Tilt3DCard>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: Vertical Stack of 3D Layered Project Cards */}
          <div className="split-right-col projects-stack">
            {projectsData.map((project, idx) => {
              const isExpanded = expandedId === project.id;

              return (
                <CRTReveal key={project.id} delay={180 + idx * 130}>
                  <Tilt3DCard as="article" className="project-card" intensity={7}>
                    <div className="project-card-top">
                      <span className="project-index">[PRJ_{project.index}]</span>
                      <span className="project-category">
                        <Cpu size={13} />
                        {project.category}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <p className="project-problem">{project.problem}</p>

                    <div className="project-workflow-box">
                      <span className="workflow-label">
                        <Layers size={14} />
                        Pipeline &amp; Methodology
                      </span>
                      <ul className="workflow-list">
                        {project.workflow.map((step) => (
                          <li key={step} className="workflow-item">
                            <CheckCircle2 size={15} className="workflow-check" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="case-study-drawer"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="case-study-inner">
                            <div className="case-study-block">
                              <h4>Challenge</h4>
                              <p>{project.caseStudy.challenge}</p>
                            </div>
                            <div className="case-study-block">
                              <h4>Approach</h4>
                              <p>{project.caseStudy.approach}</p>
                            </div>
                            <div className="case-study-block">
                              <h4>Outcome</h4>
                              <p>{project.caseStudy.outcome}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="project-tech-stack">
                      {project.techStack.map((tech, tIdx) => (
                        <motion.span
                          key={tech}
                          className="tech-pill"
                          initial={{ opacity: 0.85 }}
                          whileHover={{
                            scale: 1.06,
                            borderColor: '#ff1744',
                            boxShadow: '0 0 14px rgba(255, 23, 68, 0.45)',
                          }}
                          transition={{ delay: tIdx * 0.02, duration: 0.2 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn btn-primary"
                        onClick={() => toggleCaseStudy(project.id)}
                        aria-expanded={isExpanded}
                      >
                        <Eye size={17} />
                        <span>{isExpanded ? 'Hide Details' : 'View Project'}</span>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </motion.button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-crimson-glass"
                      >
                        <Github size={17} />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </Tilt3DCard>
                </CRTReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
