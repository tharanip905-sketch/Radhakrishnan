import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { contactData, personalInfo } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import CRTSectionHeader from './CRTSectionHeader';
import CRTReveal from './CRTReveal';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please enter a message.';
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mailSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    setStatus('submitted');
    window.location.href = `mailto:${personalInfo.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="contact-grid">
          {/* LEFT CONTENT: Terminal Command Heading + Direct Channels */}
          <div className="contact-left-col">
            <CRTSectionHeader
              command="open ./uplink_contact.sh"
              kicker="Get In Touch"
              title="Let's Build Something"
              highlight="Impactful"
              titleSuffix=" Together."
              subtitle={contactData.opportunityMessage}
              className="contact-header"
            />

            <CRTReveal delay={180}>
              <Tilt3DCard className="contact-info-card" intensity={5}>
                <div className="contact-availability-badge">
                  <Sparkles size={15} />
                  <span>STATUS: OPEN FOR INTERNSHIPS &amp; ROLES</span>
                </div>

                <h3 className="contact-panel-title">Direct Contact Channels</h3>

                <div className="contact-details-list">
                  <div className="contact-detail-item">
                    <div className="contact-icon icon-crimson">
                      <Mail size={19} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="detail-label">Email</span>
                      <div className="detail-value-row">
                        <a href={`mailto:${personalInfo.email}`} className="detail-link">
                          {personalInfo.email}
                        </a>
                        <button
                          type="button"
                          className="copy-email-btn"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          title="Copy email"
                        >
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="contact-detail-item">
                    <div className="contact-icon icon-dark-crimson">
                      <Phone size={19} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="detail-label">Phone</span>
                      <a href={personalInfo.phoneHref} className="detail-link">
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="contact-detail-item">
                    <div className="contact-icon icon-crimson">
                      <MapPin size={19} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="detail-label">Location</span>
                      <span className="detail-value">{personalInfo.locationDetail}</span>
                    </div>
                  </div>
                </div>

                <div className="contact-social-section">
                  <span className="detail-label">Social Profiles</span>
                  <div className="contact-social-links">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-crimson-glass"
                    >
                      <Linkedin size={17} />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-crimson-outline"
                    >
                      <Github size={17} />
                      <span>GitHub</span>
                    </a>
                    <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
                      <Mail size={17} />
                      <span>Email Me</span>
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </CRTReveal>
          </div>

          {/* RIGHT CONTENT: Futuristic CRT Terminal Contact Form (Below on Mobile) */}
          <CRTReveal delay={240}>
            <Tilt3DCard className="contact-form-card" intensity={4}>
              <div className="contact-terminal-bar">
                <span className="contact-term-title">
                  <Terminal size={13} />
                  MESSAGE_TRANSMITTER // CRT_INPUT
                </span>
                <span className="contact-term-status">READY</span>
              </div>

              <h3 className="contact-panel-title">Send a Message</h3>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">&gt; INPUT_NAME</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">&gt; INPUT_EMAIL</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">&gt; INPUT_SUBJECT</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Internship / ML Collaboration / Software Role"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">&gt; INPUT_MESSAGE</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share details about the opportunity or project..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                {status === 'submitted' && (
                  <div className="form-success-banner" role="status">
                    <CheckCircle2 size={18} />
                    <span>
                      Your email draft is ready! If your mail app didn&apos;t open automatically,
                      reach out directly at <strong>{personalInfo.email}</strong>.
                    </span>
                  </div>
                )}

                <div className="form-submit-row">
                  <button type="submit" className="btn btn-primary contact-submit-btn">
                    <Send size={17} />
                    <span>Transmit Message</span>
                  </button>
                  {status === 'submitted' && (
                    <button
                      type="button"
                      className="reset-form-btn"
                      onClick={() => {
                        setFormData({ name: '', email: '', subject: '', message: '' });
                        setStatus('idle');
                      }}
                    >
                      Clear Form
                    </button>
                  )}
                </div>
              </form>
            </Tilt3DCard>
          </CRTReveal>
        </div>
      </div>
    </section>
  );
}
