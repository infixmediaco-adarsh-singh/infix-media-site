import { useEffect } from 'react';

/**
 * Lenis smooth scroll — loaded lazily so the bundle stays lean.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let lenis: { destroy: () => void; raf: (t: number) => void } | null = null;
    let rafId = 0;

    import('lenis').then(({ default: Lenis }) => {
      const instance = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis = instance as unknown as { destroy: () => void; raf: (t: number) => void };
      const raf = (time: number) => {
        instance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // GSAP ScrollTrigger integration
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          gsap.registerPlugin(ScrollTrigger);
          instance.on('scroll', ScrollTrigger.update);
          ScrollTrigger.refresh();
        }
      );
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return null;
}
