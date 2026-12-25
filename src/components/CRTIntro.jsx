import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward } from 'lucide-react';
import './CRTIntro.css';

const TERMINAL_LINES = [
  'INITIALIZING PORTFOLIO...',
  'LOADING DEVELOPER PROFILE...',
  'CONNECTING PROJECT MODULES...',
  'LOADING SKILLS...',
  'SYSTEM READY.',
];

export default function CRTIntro({ onComplete }) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(1); // 1: dot, 2: scan/glitch, 3: terminal, 4: RV logo
  const [typedLines, setTypedLines] = useState([]);
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [currentCharIdx, setCurrentCharIdx] = useState(0);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem('rv_crt_intro_seen', '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('rv_crt_intro_seen') === '1';
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      onComplete?.();
      return;
    }

    setVisible(true);

    const t2 = setTimeout(() => setStep(2), 420);
    const t3 = setTimeout(() => setStep(3), 1020);
    const t4 = setTimeout(() => setStep(4), 2450);
    const t5 = setTimeout(() => finishIntro(), 3350);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [finishIntro, onComplete]);

  // Step 3 Typewriter Sequence
  useEffect(() => {
    if (!visible || step !== 3) return;
    if (currentLineIdx >= TERMINAL_LINES.length) return;

    const targetLine = TERMINAL_LINES[currentLineIdx];
    const timer = setTimeout(() => {
      if (currentCharIdx < targetLine.length) {
        const nextSlice = targetLine.slice(0, currentCharIdx + 2);
        setTypedLines((prev) => {
          const updated = [...prev];
          updated[currentLineIdx] = nextSlice;
          return updated;
        });
        setCurrentCharIdx((c) => c + 2);
      } else {
        setCurrentLineIdx((l) => l + 1);
        setCurrentCharIdx(0);
      }
    }, 16);

    return () => clearTimeout(timer);
  }, [visible, step, currentLineIdx, currentCharIdx]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`crt-intro-overlay ${step === 2 ? 'crt-flicker-active' : ''}`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio CRT boot sequence"
        >
          {/* Scanlines & CRT Bezel Glow */}
          <div className={`crt-intro-scanlines ${step >= 2 ? 'scanlines-on' : ''}`} aria-hidden="true" />
          <div className={`crt-ambient-bloom ${step >= 2 ? 'bloom-on' : ''}`} aria-hidden="true" />

          {/* Skip Intro Button */}
          <button
            type="button"
            className="crt-skip-btn"
            onClick={finishIntro}
            aria-label="Skip intro animation"
          >
            <span>Skip Intro</span>
            <FastForward size={14} />
          </button>

          {/* STEP 1: Center Red Phosphor Point */}
          {step === 1 && (
            <motion.div
              className="crt-phosphor-dot"
              initial={{ scale: 0.3, opacity: 0.2 }}
              animate={{ scale: [0.6, 1.5, 1], opacity: [0.4, 1, 0.9] }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          )}

          {/* STEP 2: Horizontal Scanning Light + Glitch */}
          {step === 2 && (
            <div className="crt-activation-stage">
              <motion.div
                className="crt-horizontal-beam"
                initial={{ scaleX: 0.05, opacity: 1 }}
                animate={{ scaleX: 1, opacity: [1, 0.85, 1] }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
              <motion.div
                className="crt-vertical-sweep"
                initial={{ top: '0%' }}
                animate={{ top: '100%' }}
                transition={{ duration: 0.55, ease: 'linear' }}
              />
              <div className="crt-glitch-banner" aria-hidden="true">
                <span>CRT_SYNC // 60HZ</span>
              </div>
            </div>
          )}

          {/* STEP 3: Terminal System Initialization */}
          {step === 3 && (
            <motion.div
              className="crt-terminal-stage"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
            >
              <div className="crt-terminal-header">
                <span className="crt-term-dot" />
                <span>RV-OS v2.6 // BOOT SEQUENCE</span>
              </div>
              <div className="crt-terminal-lines">
                {TERMINAL_LINES.map((line, idx) => {
                  const text = typedLines[idx];
                  if (text === undefined && idx > currentLineIdx) return null;
                  const isReady = line === 'SYSTEM READY.' && text === line;
                  return (
                    <div
                      key={line}
                      className={`crt-terminal-line ${isReady ? 'crt-line-ready' : ''}`}
                    >
                      <span className="crt-prompt">&gt;</span>
                      <span>{text || ''}</span>
                      {idx === currentLineIdx && currentLineIdx < TERMINAL_LINES.length && (
                        <span className="crt-cursor" aria-hidden="true" />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: 3D Metallic Crimson RV Logo Reveal */}
          {step === 4 && (
            <motion.div
              className="crt-logo-stage"
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: [0, 1, 1], scale: [0.72, 1.04, 1] }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="crt-logo-ring" aria-hidden="true" />
              <div className="crt-logo-3d" data-text="RV">
                RV
              </div>
              <motion.p
                className="crt-logo-caption"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                RADHAKRISHNAN V
              </motion.p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
