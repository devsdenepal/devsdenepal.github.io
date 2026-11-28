import React, { useEffect, useRef } from 'react';

export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window.matchMedia !== 'function') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (!finePointer || prefersReduced) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        active = false;
        if (targetX === 0 && targetY === 0) {
          el.style.transform = '';
        }
      }
    };

    const startTick = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      targetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      targetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      startTick();
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      startTick();
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
      el.style.transform = '';
    };
  }, [strength]);

  return (
    <span ref={ref} className="magnetic inline-block">
      {children}
    </span>
  );
}
