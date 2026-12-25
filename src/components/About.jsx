import { GraduationCap, BrainCircuit, Code, Briefcase, Target, Terminal } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './About.css';

const iconMap = [GraduationCap, BrainCircuit, Code, Briefcase, Target];

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="about-grid">
          {/* LEFT CONTENT: Terminal Command Heading + CRT Biography Panel */}
          <div className="about-left-col">
            <CRTSectionHeader
              command="cat ./radhakrishnan_v.bio"
              kicker="About Me"
              title="Engineering"
              highlight="Intelligent Systems"
              titleSuffix=" & Reliable Code"
              className="about-header"
            />

            <CRTReveal delay={140}>
              <div className="about-layered-stage">
                <div className="about-depth-backplate" aria-hidden="true" />
                <Tilt3DCard className="about-bio-card" intensity={5}>
                  <div className="crt-panel-topbar">
                    <span className="crt-panel-title">
                      <Terminal size={13} />
                      BIO_STREAM // RADHAKRISHNAN_V.TXT
                    </span>
                    <span className="crt-panel-status">READ_ONLY</span>
                  </div>

                  <div className="about-paragraphs">
                    {aboutData.paragraphs.map((paragraph, idx) => (
                      <CRTReveal key={idx} delay={160 + idx * 110} className="about-line-row">
                        <span className="about-line-num">0{idx + 1}</span>
                        <p className="about-paragraph">{paragraph}</p>
                      </CRTReveal>
                    ))}
                  </div>
                </Tilt3DCard>
              </div>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: 3D Glass Information Cards (Below on Mobile) */}
          <div className="about-highlights-col">
            {aboutData.highlights.map((item, idx) => {
              const Icon = iconMap[idx % iconMap.length];
              const isPrimary = idx % 2 === 0;
              return (
                <CRTReveal key={item.label} delay={220 + idx * 80}>
                  <Tilt3DCard className="about-highlight-card" intensity={7}>
                    <div className={`highlight-icon-box ${isPrimary ? 'icon-crimson' : 'icon-dark-crimson'}`}>
                      <Icon size={20} />
                    </div>
                    <div className="highlight-body">
                      <span className="highlight-label">{item.label}</span>
                      <h3 className="highlight-value">{item.value}</h3>
                      <p className="highlight-subvalue">{item.subvalue}</p>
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
