import { useEffect } from 'react';

const useGsapMicroInteractions = (dependencyKey) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) {
      return undefined;
    }

    let isActive = true;
    let cleanups = [];
    let idleCallbackId = null;

    const initializeInteractions = async () => {
      try {
        const { gsap } = await import('gsap');
        if (!isActive) {
          return;
        }

        const tiltTargets = gsap.utils.toArray('[data-gsap-tilt]');
        tiltTargets.forEach((target) => {
          const element = target;
          if (!(element instanceof HTMLElement)) {
            return;
          }

          gsap.set(element, {
            transformPerspective: 900,
            transformOrigin: 'center center',
            willChange: 'transform',
          });

          const rotateXTo = gsap.quickTo(element, 'rotateX', { duration: 0.28, ease: 'power2.out' });
          const rotateYTo = gsap.quickTo(element, 'rotateY', { duration: 0.28, ease: 'power2.out' });
          const yTo = gsap.quickTo(element, 'y', { duration: 0.3, ease: 'power2.out' });

          const onMove = (event) => {
            const rect = element.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            rotateYTo(x * 4.5);
            rotateXTo(-y * 4.5);
            yTo(-4);
          };

          const onLeave = () => {
            rotateXTo(0);
            rotateYTo(0);
            yTo(0);
          };

          element.addEventListener('mousemove', onMove);
          element.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            element.removeEventListener('mousemove', onMove);
            element.removeEventListener('mouseleave', onLeave);
            gsap.killTweensOf(element);
            element.style.willChange = 'auto';
          });
        });

        const navLinks = gsap.utils.toArray('[data-gsap-navlink]');
        navLinks.forEach((target) => {
          const element = target;
          if (!(element instanceof HTMLElement)) {
            return;
          }

          const onEnter = () => {
            gsap.to(element, {
              y: -2,
              textShadow: '0 0 12px rgba(0, 245, 255, 0.35)',
              duration: 0.22,
            });
          };

          const onLeave = () => {
            gsap.to(element, { y: 0, textShadow: 'none', duration: 0.28 });
          };

          element.addEventListener('mouseenter', onEnter);
          element.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            element.removeEventListener('mouseenter', onEnter);
            element.removeEventListener('mouseleave', onLeave);
            gsap.killTweensOf(element);
          });
        });

        const glowTargets = gsap.utils.toArray('[data-gsap-glow]');
        glowTargets.forEach((target) => {
          const element = target;
          if (!(element instanceof HTMLElement)) {
            return;
          }

          const onEnter = () => {
            gsap.to(element, { boxShadow: '0 0 28px rgba(0, 245, 255, 0.35)', duration: 0.28 });
          };

          const onLeave = () => {
            gsap.to(element, { boxShadow: '0 0 0 rgba(0, 245, 255, 0)', duration: 0.35 });
          };

          element.addEventListener('mouseenter', onEnter);
          element.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            element.removeEventListener('mouseenter', onEnter);
            element.removeEventListener('mouseleave', onLeave);
            gsap.killTweensOf(element);
          });
        });
      } catch (error) {
        console.error('Failed to load GSAP interactions:', error);
      }
    };

    if ('requestIdleCallback' in window) {
      idleCallbackId = window.requestIdleCallback(() => {
        void initializeInteractions();
      });
    } else {
      void initializeInteractions();
    }

    return () => {
      isActive = false;
      if (idleCallbackId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleCallbackId);
      }
      cleanups.forEach((cleanup) => cleanup());
      cleanups = [];
    };
  }, [dependencyKey]);
};

export default useGsapMicroInteractions;
