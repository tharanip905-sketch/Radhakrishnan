import { motion } from 'framer-motion';
import './CRTSectionTransition.css';

export default function CRTSectionTransition({ label = 'SYNC' }) {
  return (
    <div className="crt-divider-wrap" aria-hidden="true">
      <div className="container crt-divider-inner">
        <motion.div
          className="crt-divider-beam"
          initial={{ scaleX: 0, opacity: 0.25 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="crt-divider-tag">{label}</span>
        <motion.div
          className="crt-divider-beam crt-divider-beam-right"
          initial={{ scaleX: 0, opacity: 0.25 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
