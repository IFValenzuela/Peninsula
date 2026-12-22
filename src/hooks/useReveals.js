import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from '../lib/gsap';

/**
 * Movimiento al llegar, igual en todo el sitio:
 * data-lines  un título sube línea por línea
 * data-rise   un bloque llega desde abajo; los hermanos entran escalonados
 * data-drift  la foto se mueve más despacio que su marco
 */
export function useReveals(scope, key) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.utils.toArray('[data-lines]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, {
            yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
        });
      });

      const rise = gsap.utils.toArray('[data-rise]');
      if (rise.length) gsap.set(rise, { y: 56, autoAlpha: 0 });
      if (rise.length) ScrollTrigger.batch(rise, {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09, clearProps: 'transform' }),
      });

      gsap.utils.toArray('[data-drift]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -7 }, {
          yPercent: 7, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
  }, { scope, dependencies: [key], revertOnUpdate: true });
}
