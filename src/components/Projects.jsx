import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Layers, CheckCircle2, ChevronDown, ChevronUp, Cpu } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleCaseStudy = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Featured Work</span>
          <h2 className="section-title">
            Machine Learning <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            End-to-end supervised machine learning pipelines built with clean preprocessing,
            exploratory data analysis, and multi-model evaluation.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projectsData.map((project, idx) => {
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                className={`glass-card project-card project-accent-${project.accent}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.12, duration: 0.55 }}
              >
                <div className="project-card-top">
                  <span className="project-index">{project.index}</span>
                  <span className={`project-category badge-${project.accent}`}>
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
                        <CheckCircle2 size={15} className={`workflow-check check-${project.accent}`} />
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
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${project.accent === 'red' ? 'btn-neon-red' : 'btn-neon-blue'}`}
                  >
                    <Github size={17} />
                    <span>View on GitHub</span>
                  </a>
                  <button
                    type="button"
                    className="case-study-toggle-btn"
                    onClick={() => toggleCaseStudy(project.id)}
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? 'Hide Case Study' : 'Case Study Details'}</span>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
