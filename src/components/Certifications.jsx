import { Award, ShieldCheck, Globe, Gamepad2, FileText, Leaf, Flag } from 'lucide-react';
import { certificationsData, extracurricularData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './Certifications.css';

const certIcons = [Globe, Gamepad2, FileText, Leaf];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        {/* CERTIFICATIONS: Left Info, Right 3D Certificate Cards */}
        <div className="split-section-grid certs-split-block">
          <div className="split-left-col split-left-sticky">
            <CRTSectionHeader
              command="verify ./certifications.sig"
              kicker="Credentials"
              title="Technical"
              highlight="Certifications"
              subtitle="Verified workshops, technical presentations, and domain certifications spanning Full Stack Web Development, Game Development, and environmental awareness."
              className="certs-header"
            />
          </div>

          <div className="split-right-col certs-grid">
            {certificationsData.map((cert, idx) => {
              const Icon = certIcons[idx % certIcons.length];
              return (
                <CRTReveal key={cert.title} delay={180 + idx * 80}>
                  <Tilt3DCard as="article" className="cert-card" intensity={8}>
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
                </CRTReveal>
              );
            })}
          </div>
        </div>

        {/* ACHIEVEMENTS: Left Info, Right 3D Achievement Card */}
        <div id="achievements" className="split-section-grid achievements-split-block">
          <div className="split-left-col">
            <CRTSectionHeader
              command="cat ./achievements.log"
              kicker="Civic Leadership"
              title="Extracurricular"
              highlight="Achievements"
              subtitle="Representing my district in official Republic Day and Independence Day ceremonial parades alongside academic and technical pursuits."
              className="achievements-header"
            />
          </div>

          <div className="split-right-col">
            <CRTReveal delay={200}>
              <Tilt3DCard as="article" className="extracurricular-card" intensity={6}>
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
            </CRTReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
