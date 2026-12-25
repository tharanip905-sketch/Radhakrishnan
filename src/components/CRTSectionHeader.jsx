import CRTReveal from './CRTReveal';

export default function CRTSectionHeader({
  command,
  kicker,
  title,
  highlight,
  titleSuffix = '',
  subtitle,
  className = '',
}) {
  return (
    <div className={`section-header ${className}`}>
      {/* Step 1: Terminal Command & Heading Appear First */}
      <CRTReveal delay={0}>
        <div className="crt-cmd-bar">
          <span className="crt-cmd-prompt">$</span>
          <span className="crt-cmd-text">{command}</span>
        </div>
        <span className="section-kicker">{kicker}</span>
        <h2 className="section-title">
          {title} <span className="gradient-text">{highlight}</span>
          {titleSuffix}
        </h2>
      </CRTReveal>

      {/* Step 2: Descriptive Text Appears Next */}
      {subtitle && (
        <CRTReveal delay={130}>
          <p className="section-subtitle">{subtitle}</p>
        </CRTReveal>
      )}
    </div>
  );
}
