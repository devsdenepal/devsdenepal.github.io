import React, { useEffect, useRef } from 'react';

export default function Marquee({ items, className = '' }) {
  const ref = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.animation = 'none';
      return;
    }

    const inner = innerRef.current;
    if (!inner) return;

    // Duplicate content for seamless loop
    inner.innerHTML = inner.innerHTML + inner.innerHTML;

    el.style.animation = 'marquee 25s linear infinite';
  }, []);

  return (
    <div
      ref={ref}
      className={`overflow-hidden whitespace-nowrap ${className}`}
      style={{ animationPlayState: 'running' }}
    >
      <div
        ref={innerRef}
        className="inline-flex items-center gap-8 md:gap-12 py-3 md:py-4"
      >
        {items.map((item, i) => (
          <span key={i} className="text-xs md:text-sm font-mono text-text-muted uppercase tracking-wider">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
