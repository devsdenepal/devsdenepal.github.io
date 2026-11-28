import React, { useEffect, useRef, useCallback } from 'react';

export default function Magnetic({ children, strength = 0.4 }) {
  const ref = useRef(null);
  const bound = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2 - window.mouseX;
    const y = rect.top + rect.height / 2 - window.mouseY;

    bound.current.x = x * strength;
    bound.current.y = y * strength;

    current.current.x += (bound.current.x - current.current.x) * 0.15;
    current.current.y += (bound.current.y - current.current.y) * 0.15;

    el.style.transform = `translate(${current.current.x}px, ${current.current.y}px)`;

    if (Math.abs(bound.current.x - current.current.x) > 0.01 || Math.abs(bound.current.y - current.current.y) > 0.01) {
      requestAnimationFrame(animate);
    }
  }, [strength]);

  useEffect(() => {
    const handleMove = (e) => {
      window.mouseX = e.clientX;
      window.mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMove);
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, [animate]);

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return <span style={{ display: 'inline-block' }}>{children}</span>;
  }

  return <span ref={ref} style={{ display: 'inline-block' }}>{children}</span>;
}
