import { useEffect } from 'react';
import Lenis from 'lenis';

const LENIS_PRESET = {
  duration: 0.9,
  smoothWheel: true,
  smoothTouch: false,
  wheelMultiplier: 0.82,
  touchMultiplier: 1,
  normalizeWheel: true,
};

const useLenis = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis(LENIS_PRESET);

    let frameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    frameId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest('a[href^="#"]');
      if (!anchor) {
        return;
      }

      const targetSelector = anchor.getAttribute('href');
      if (!targetSelector || targetSelector === '#') {
        return;
      }

      const targetElement = document.querySelector(targetSelector);
      if (!targetElement) {
        return;
      }

      event.preventDefault();
      lenis.scrollTo(targetElement, { offset: -80, duration: 0.95 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);
};

export default useLenis;
