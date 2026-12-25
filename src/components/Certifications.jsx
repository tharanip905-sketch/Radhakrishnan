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
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Credentials &amp; Leadership</span>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="certs-grid">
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

        <Tilt3DCard
          as="article"
          className="extracurricular-card"
          intensity={5}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="extra-left">
            <div className="extra-icon-badge">
              <Flag size={24} />
            </div>
            <div>
              <span className="extra-kicker">
                <Award size={14} />
                Extracurricular Achievement &amp; Civic Leadership
              </span>
              <h3 className="extra-title">
                {extracurricularData.title} — {extracurricularData.organization}
              </h3>
              <p className="extra-desc">{extracurricularData.description}</p>
            </div>
          </div>

          <div className="extra-events">
            {extracurricularData.events.map((ev, i) => (
              <span key={ev} className={`extra-event-pill ${i === 0 ? 'pill-bright' : 'pill-deep'}`}>
                {ev}
              </span>
            ))}
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
