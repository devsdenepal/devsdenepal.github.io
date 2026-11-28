import React from 'react';

export default function Marquee({ items, className = '' }) {
  if (!items || items.length === 0) return null;

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="hidden motion-reduce:flex motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-2 motion-reduce:px-6 motion-reduce:py-3">
        {items.map((item, i) => (
          <span key={i} className="font-mono text-xs md:text-sm uppercase tracking-wider text-text-muted">
            {item}
          </span>
        ))}
      </div>

      <div
        className="flex w-max whitespace-nowrap motion-reduce:hidden"
        style={{ animation: 'marquee 28s linear infinite' }}
      >
        <div className="flex shrink-0 items-center gap-8 py-3 pr-8 md:gap-12 md:py-4 md:pr-12">
          {items.map((item, i) => (
            <span key={`a-${i}`} className="font-mono text-xs md:text-sm uppercase tracking-wider text-text-muted">
              {item}
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-8 py-3 pr-8 md:gap-12 md:py-4 md:pr-12">
          {items.map((item, i) => (
            <span key={`b-${i}`} className="font-mono text-xs md:text-sm uppercase tracking-wider text-text-muted">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
