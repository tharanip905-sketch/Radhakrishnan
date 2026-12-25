import { motion } from 'framer-motion';
import { Award, ShieldCheck, Globe, Gamepad2, FileText, Leaf, Flag } from 'lucide-react';
import { certificationsData, extracurricularData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import './Certifications.css';

const certIcons = [Globe, Gamepad2, FileText, Leaf];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        {/* CERTIFICATIONS: Left Info, Right Certificate Cards */}
        <div className="split-section-grid certs-split-block">
          <motion.div
            className="split-left-col split-left-sticky"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-header certs-header">
              <span className="section-kicker">Credentials</span>
              <h2 className="section-title">
                Technical <span className="gradient-text">Certifications</span>
              </h2>
              <p className="section-subtitle">
                Verified workshops, technical presentations, and domain certifications spanning Full
                Stack Web Development, Game Development, and environmental awareness.
              </p>
            </div>
          </motion.div>

          <div className="split-right-col certs-grid">
            {certificationsData.map((cert, idx) => {
              const Icon = certIcons[idx % certIcons.length];
              return (
                <Tilt3DCard
                  key={cert.title}
                  as="article"
                  className="cert-card"
                  intensity={8}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                >
                  <div className="cert-card-top">
                    <div className={`cert-icon ${idx % 2 === 0 ? 'icon-crimson' : 'icon-dark-crimson'}`}>
                      <Icon size={21} />
                    </div>
                    <span className="cert-verified">
                      <ShieldCheck size={14} />
                      Verified
                    </span>
                  </div>

                  <span className="cert-category">{cert.category}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">
                    Issued by <span>{cert.issuer}</span>
                  </p>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>

        {/* ACHIEVEMENTS: Left Info, Right 3D Achievement Card */}
        <div id="achievements" className="split-section-grid achievements-split-block">
          <motion.div
            className="split-left-col"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-header achievements-header">
              <span className="section-kicker">Civic Leadership</span>
              <h2 className="section-title">
                Extracurricular <span className="gradient-text">Achievements</span>
              </h2>
              <p className="section-subtitle">
                Representing my district in official Republic Day and Independence Day ceremonial
                parades alongside academic and technical pursuits.
              </p>
            </div>
          </motion.div>

          <div className="split-right-col">
            <Tilt3DCard
              as="article"
              className="extracurricular-card"
              intensity={6}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
            >
              <div className="extra-top-row">
                <div className="extra-icon-badge">
                  <Flag size={22} />
                </div>
                <span className="extra-kicker">
                  <Award size={14} />
                  {extracurricularData.organization}
                </span>
              </div>

              <h3 className="extra-title">{extracurricularData.title}</h3>
              <p className="extra-desc">{extracurricularData.description}</p>

              <div className="extra-events">
                {extracurricularData.events.map((ev, i) => (
                  <span key={ev} className={`extra-event-pill ${i === 0 ? 'pill-bright' : 'pill-deep'}`}>
                    {ev}
                  </span>
                ))}
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
