import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Globe, Wrench, Users, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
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
          {/* LEFT CONTENT: Terminal Command Heading, Intro & Stack Summary */}
          <div className="split-left-col split-left-sticky">
            <CRTSectionHeader
              command="ls ./skills --modules"
              kicker="Technical Stack"
              title="Skills &"
              highlight="Core Capabilities"
              subtitle={skillsData.intro}
              className="skills-header"
            />

            <CRTReveal delay={200}>
              <Tilt3DCard className="skills-summary-card" intensity={6}>
                <div className="skills-summary-badge">
                  <Sparkles size={14} />
                  <span>LOADED MODULES: 0{skillsData.categories.length}</span>
                </div>
                <ul className="skills-summary-list">
                  <li>Python &amp; Java Software Engineering</li>
                  <li>Scikit-learn, Pandas, NumPy &amp; Matplotlib</li>
                  <li>EDA, Feature Selection, Classification &amp; Regression</li>
                  <li>Git, GitHub, HTML &amp; Microsoft Excel</li>
                </ul>
              </Tilt3DCard>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: Terminal Skill Modules Grid (Below on Mobile) */}
          <div className="split-right-col skills-grid">
            {skillsData.categories.map((category, catIdx) => {
              const Icon = categoryIcons[category.id] || Code2;
              const isWide = category.id === 'ml-ds' || category.id === 'soft-skills';

              return (
                <CRTReveal
                  key={category.id}
                  delay={180 + catIdx * 90}
                  className={isWide ? 'skill-grid-span-2' : ''}
                >
                  <Tilt3DCard as="article" className="skill-category-card" intensity={6}>
                    <div className="skill-module-bar">
                      <span>[MOD_0{catIdx + 1}]</span>
                      <span className="skill-module-state">ACTIVE</span>
                    </div>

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
                </CRTReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
