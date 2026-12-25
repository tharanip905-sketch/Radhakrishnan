import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import './CRTScrollProgress.css';

export default function CRTScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <>
      <div className="crt-scroll-track" aria-hidden="true">
        <motion.div className="crt-scroll-bar" style={{ scaleX }} />
      </div>
      <div className="crt-scroll-telemetry" aria-hidden="true">
        <span className="telemetry-dot" />
        <span>SYS_SCROLL // {String(percent).padStart(3, '0')}%</span>
      </div>
    </>
  );
}
