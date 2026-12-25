import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, useReducedMotion } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  intensity = 8,
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(50);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${rawGlowX}% ${rawGlowY}%, rgba(255, 23, 68, 0.16), rgba(220, 20, 60, 0.05) 38%, transparent 70%)`;

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - py) * intensity * 2);
    rawRotateY.set((px - 0.5) * intensity * 2);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlowX.set(50);
    rawGlowY.set(50);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <div className="tilt-3d-wrapper">
      <MotionTag
        ref={ref}
        className={`glass-card tilt-3d-surface ${className}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        {...props}
      >
        <motion.div
          className="tilt-glare"
          aria-hidden="true"
          style={{ background: glareBackground }}
        />
        {children}
      </MotionTag>
    </div>
  );
}
