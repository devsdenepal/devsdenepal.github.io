import React, { useEffect, useRef } from 'react';

export default function GradientBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const blobs = el.querySelectorAll('.blob');
    blobs.forEach((blob, i) => {
      const duration = 12 + i * 4;
      const delay = i * 2;
      const x = 20 + i * 30;
      const y = 20 + i * 40;

      blob.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.6 },
          { transform: `translate(${x + 60}px, ${y - 40}px) scale(1.2)`, opacity: 0.8 },
          { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.6 },
        ],
        {
          duration: duration * 1000,
          iterations: Infinity,
          delay: delay * 1000,
          easing: 'ease-in-out',
        }
      );
    });

    return () => {
      blobs.forEach((blob) => blob.getAnimations().forEach((a) => a.cancel()));
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="blob" style={{ width: '600px', height: '600px', borderRadius: '50%', background: 'var(--color-accent)', opacity: 0.4, filter: 'blur(100px)', position: 'absolute', top: '-200px', left: '-100px', mixBlendMode: 'screen' }} />
      <div className="blob" style={{ width: '500px', height: '500px', borderRadius: '50%', background: 'var(--color-accent-2)', opacity: 0.35, filter: 'blur(90px)', position: 'absolute', bottom: '-150px', right: '-50px', mixBlendMode: 'screen' }} />
      <div className="blob" style={{ width: '400px', height: '400px', borderRadius: '50%', background: '#ffffff', opacity: 0.2, filter: 'blur(80px)', position: 'absolute', top: '40%', left: '50%', transform: 'translateX(-50%)', mixBlendMode: 'screen' }} />
    </div>
  );
}
