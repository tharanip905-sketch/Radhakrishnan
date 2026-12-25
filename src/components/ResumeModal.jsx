import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Mail, ExternalLink, Info } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="glass-card resume-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-header">
              <div className="resume-modal-badge">
                <FileText size={18} />
                <span>Resume Download</span>
              </div>
              <button
                type="button"
                className="resume-modal-close"
                onClick={onClose}
                aria-label="Close resume modal"
              >
                <X size={20} />
              </button>
            </div>

            <h3 id="resume-modal-title" className="resume-modal-title">
              {personalInfo.name} — One-Page Resume
            </h3>
            <p className="resume-modal-desc">{personalInfo.resumePrompt}</p>

            <div className="resume-notice-box">
              <Info size={18} className="resume-notice-icon" />
              <div>
                <strong>Resume PDF Ready to Connect:</strong> Place your resume file at{' '}
                <code>public/Radhakrishnan_V_Resume.pdf</code> and this button will automatically
                download your PDF directly.
              </div>
            </div>

            <div className="resume-modal-actions">
              <a
                href={`mailto:${personalInfo.email}?subject=Request%20for%20Resume%20-%20Radhakrishnan%20V`}
                className="btn btn-primary"
              >
                <Mail size={17} />
                Request Resume via Email
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-crimson-glass"
              >
                <ExternalLink size={17} />
                View LinkedIn Profile
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
