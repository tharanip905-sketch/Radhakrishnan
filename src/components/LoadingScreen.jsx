import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="loader-content">
            <div className="loader-emblem">
              <div className="loader-ring loader-ring-red" />
              <div className="loader-ring loader-ring-inner" />
              <span className="loader-initials">RV</span>
            </div>

            <motion.p
              className="loader-name"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              RADHAKRISHNAN V
            </motion.p>
            <p className="loader-subtitle">AI • MACHINE LEARNING • SOFTWARE DEV</p>

            <div className="loader-bar-track">
              <motion.div
                className="loader-bar-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
