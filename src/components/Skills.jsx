import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Globe, Wrench, Users, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './Skills.css';

const categoryIcons = {
  programming: Code2,
  'ml-ds': BrainCircuit,
  web: Globe,
  tools: Wrench,
  'soft-skills': Users,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="split-section-grid">
          {/* LEFT CONTENT: Heading, Introduction & Stack Summary */}
          <motion.div
            className="split-left-col split-left-sticky"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-header skills-header">
              <span className="section-kicker">Technical Stack</span>
              <h2 className="section-title">
                Skills &amp; <span className="gradient-text">Core Capabilities</span>
              </h2>
              <p className="section-subtitle">{skillsData.intro}</p>
            </div>

            <Tilt3DCard className="skills-summary-card" intensity={6}>
              <div className="skills-summary-badge">
                <Sparkles size={14} />
                <span>Core Focus Areas</span>
              </div>
              <ul className="skills-summary-list">
                <li>Python &amp; Java Software Engineering</li>
                <li>Scikit-learn, Pandas, NumPy &amp; Matplotlib</li>
                <li>EDA, Feature Selection, Classification &amp; Regression</li>
                <li>Git, GitHub, HTML &amp; Microsoft Excel</li>
              </ul>
            </Tilt3DCard>
          </motion.div>

          {/* RIGHT CONTENT: Responsive 3D Skill Cards Grid (Below on Mobile) */}
          <div className="split-right-col skills-grid">
            {skillsData.categories.map((category, catIdx) => {
              const Icon = categoryIcons[category.id] || Code2;
              const isWide = category.id === 'ml-ds' || category.id === 'soft-skills';

              return (
                <div
                  key={category.id}
                  className={isWide ? 'skill-grid-span-2' : ''}
                >
                  <Tilt3DCard
                    as="article"
                    className="skill-category-card"
                    intensity={6}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ delay: catIdx * 0.08, duration: 0.5 }}
                  >
                    <div className="skill-card-header">
                      <div className={`skill-cat-icon ${catIdx % 2 === 0 ? 'icon-crimson' : 'icon-dark-crimson'}`}>
                        <Icon size={21} />
                      </div>
                      <div>
                        <span className="skill-cat-subtitle">{category.subtitle}</span>
                        <h3 className="skill-cat-title">{category.title}</h3>
                      </div>
                    </div>

                    <div className="skill-items-list">
                      {category.skills.map((skill, skillIdx) => (
                        <motion.div
                          key={skill.name}
                          className="skill-chip-card"
                          initial={{ opacity: 0, scale: 0.96 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ delay: skillIdx * 0.04, duration: 0.35 }}
                          whileHover={{ y: -3 }}
                        >
                          <div className="skill-chip-top">
                            <span className="skill-chip-name">{skill.name}</span>
                            <span className="skill-chip-tag">{skill.tag}</span>
                          </div>
                          <div className="skill-pulse-track" aria-hidden="true">
                            <span
                              className="skill-pulse-beam"
                              style={{ animationDelay: `${skillIdx * 0.35}s` }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
