import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText } from '../../lib/gsap.js';

export default function SplitReveal({ children, className = '', once = true }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        gsap.set(el, { opacity: 1, visibility: 'visible' });
        return;
      }

      const split = new SplitText(el, {
        type: 'lines,words,chars',
        linesClass: 'split-line',
      });

      gsap.set(split.words, { display: 'inline-block', whiteSpace: 'nowrap' });
      gsap.set(split.chars, {
        opacity: 0,
        y: '100%',
        transformOrigin: '0% 100%',
      });

      gsap.to(split.chars, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.02,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: ref, dependencies: [once] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
