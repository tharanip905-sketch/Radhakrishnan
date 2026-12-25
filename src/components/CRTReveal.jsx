import { useRef, useState, useEffect } from 'react';

export function useSafeInView(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: options.threshold ?? 0.05,
        rootMargin: options.rootMargin ?? '60px 0px',
      }
    );

    observer.observe(el);

    // Safety fallback: never leave content hidden if scroll/observer skips
    const fallbackTimer = setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 350) {
        setVisible(true);
      }
    }, 1800);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [options.threshold, options.rootMargin]);

  return [ref, visible];
}

export default function CRTReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}) {
  const [ref, visible] = useSafeInView();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`crt-reveal-block ${visible ? 'crt-revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
