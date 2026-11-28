import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Register GSAP plugins once
gsap.registerPlugin(ScrollTrigger, SplitText);

// Smooth lag smoothing for scroll-driven animations
gsap.ticker.lagSmoothing(0);

export { gsap, ScrollTrigger, SplitText };
