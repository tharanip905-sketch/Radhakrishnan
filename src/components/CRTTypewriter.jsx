import { useState, useEffect } from 'react';

export default function CRTTypewriter({
  text,
  active = true,
  speed = 28,
  delay = 0,
  showCursor = true,
  className = '',
}) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayed(text);
      setDone(true);
      return;
    }

    if (!active) return;

    let idx = 0;
    let intervalId;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        idx += 1;
        setDisplayed(text.slice(0, idx));
        if (idx >= text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, active, speed, delay]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{displayed}</span>
      {showCursor && !done && active && <span className="crt-inline-cursor" aria-hidden="true" />}
    </span>
  );
}
