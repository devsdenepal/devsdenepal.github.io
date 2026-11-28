import React, { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsap.js';
import { ScrollTrigger } from '../../lib/gsap.js';

export default function SplitReveal({ children, className = '', once = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check reduced motion
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.visibility = 'visible';
      return;
    }

    const split = new SplitText(el, {
      type: 'lines,words,chars',
      linesClass: 'split-line',
    });

    gsap.set(split.chars, {
      opacity: 0,
      y: '100%',
      transformOrigin: '0% 100%',
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: once,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    });

    tl.to(split.chars, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.02,
      ease: 'power3.out',
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
      split.revert();
    };
  }, [children, className, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
