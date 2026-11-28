import React, { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isTouch) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovered = false;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleEnter = (e) => {
      isHovered = true;
      const target = e.currentTarget;
      if (target.closest('a, button, [role="link"], .card, .magnetic')) {
        ring.style.transform = `scale(2.5)`;
        ring.style.backgroundColor = 'var(--accent-2)';
        ring.style.mixBlendMode = 'difference';
        dot.style.transform = `scale(0)`;
        if (target.closest('.project-card')) {
          dot.textContent = 'View';
          dot.style.fontSize = '0.7rem';
          dot.style.fontFamily = 'var(--font-mono)';
        } else {
          dot.textContent = '';
        }
      }
    };

    const handleLeave = () => {
      isHovered = false;
      ring.style.transform = `scale(1)`;
      ring.style.backgroundColor = 'transparent';
      ring.style.mixBlendMode = 'normal';
      dot.style.transform = `scale(1)`;
      dot.textContent = '';
    };

    const handleClick = () => {
      ring.style.transform = `scale(0.4)`;
      setTimeout(() => {
        ring.style.transform = `scale(1)`;
      }, 200);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) scale(${isHovered ? 2.5 : 1})`;

      requestAnimationFrame(animate);
    };

    document.body.style.cursor = 'none';

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseenter', handleEnter, true);
    document.addEventListener('mouseleave', handleLeave, true);
    document.addEventListener('mousedown', handleClick);

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseenter', handleEnter, true);
      document.removeEventListener('mouseleave', handleLeave, true);
      document.removeEventListener('mousedown', handleClick);
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="fixed -z-10 pointer-events-none w-2 h-2 rounded-full bg-accent mix-blend-difference" />
      <div ref={ringRef} className="fixed -z-10 pointer-events-none w-10 h-10 rounded-full border-[1px] border-accent/50 mix-blend-difference transition-transform duration-300" />
    </>
  );
}
