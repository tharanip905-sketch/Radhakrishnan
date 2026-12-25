import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { navLinks, personalInfo } from './data/portfolioData';
import CRTIntro from './components/CRTIntro';
import CRTScrollProgress from './components/CRTScrollProgress';
import CRTSectionTransition from './components/CRTSectionTransition';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const topOrbY = useTransform(scrollY, [0, 2400], [0, 140]);
  const bottomOrbY = useTransform(scrollY, [0, 2400], [0, -140]);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
      } else if (window.scrollY < 120) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(personalInfo.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = personalInfo.resumePath;
        link.download = 'Radhakrishnan_V_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to modal if PDF is not yet supplied
    }
    setResumeModalOpen(true);
  }, []);

  return (
    <>
      <CRTIntro onComplete={handleIntroComplete} />
      <CRTScrollProgress />

      <div className="ambient-backdrop" aria-hidden="true">
        <motion.div
          className="ambient-orb ambient-orb-top"
          style={prefersReducedMotion ? undefined : { y: topOrbY }}
        />
        <motion.div
          className="ambient-orb ambient-orb-bottom"
          style={prefersReducedMotion ? undefined : { y: bottomOrbY }}
        />
        <div className="ambient-orb ambient-orb-center" />
        <div className="ambient-grid-3d" />
      </div>

      <div className="crt-vignette-overlay" aria-hidden="true" />
      <div className="crt-scanlines-overlay" aria-hidden="true" />

      <ParticleBackground />

      <Navbar
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
        introDone={introDone}
      />

      <main>
        <Hero onDownloadResume={handleDownloadResume} introDone={introDone} />
        <CRTSectionTransition label="01 // ABOUT.SYS" />
        <About />
        <CRTSectionTransition label="02 // SKILLS.MOD" />
        <Skills />
        <CRTSectionTransition label="03 // PROJECTS.ML" />
        <Projects />
        <CRTSectionTransition label="04 // EXPERIENCE.LOG" />
        <Experience />
        <CRTSectionTransition label="05 // EDUCATION.DB" />
        <Education />
        <CRTSectionTransition label="06 // CERTS.SIG" />
        <Certifications />
        <CRTSectionTransition label="07 // UPLINK.SH" />
        <Contact />
      </main>

      <Footer />
      <MobileBottomNav activeSection={activeSection} />
      <BackToTop />
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
