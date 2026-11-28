import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

let lenis = null;
let tickerCallback = null;

gsap.ticker.lagSmoothing(0);

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function isFinePointer() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches
  );
}

export function initSmoothScroll() {
  if (typeof window === 'undefined') return null;

  if (prefersReducedMotion() || !isFinePointer()) {
    return null;
  }

  if (lenis) return lenis;

  gsap.ticker.lagSmoothing(0);

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    infinite: false,
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);

  return lenis;
}

export function getLenis() {
  return lenis;
}

export function scrollTo(target, options = {}) {
  const reduced = prefersReducedMotion();
  if (lenis && !reduced) {
    lenis.scrollTo(target, { offset: -80, ...options });
    return;
  }

  if (typeof window !== 'undefined') {
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
      window.scrollTo({ top, behavior: reduced || options.immediate ? 'auto' : 'smooth' });
    }
  }
}

export function destroySmoothScroll() {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}
