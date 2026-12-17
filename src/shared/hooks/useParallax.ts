'use client';

import { RefObject, useEffect } from 'react';

type ParallaxAxis = 'x' | 'y';

// interface UseParallaxOptions {
//   containerRef: RefObject<HTMLElement | null>;
//   targetRef: RefObject<HTMLElement | null>;
//   speed?: number;
//   isActive: boolean;
//   axis?: ParallaxAxis;
// }

// function useParallax({
//   containerRef,
//   targetRef,
//   speed = 0.2,
//   axis = 'y',
//   isActive,
// }: UseParallaxOptions): void {
//   useEffect(() => {
//     const container = containerRef.current;
//     const target = targetRef.current;

//     if (!container || !target || !isActive) return;

//     const updateParallax = (element: HTMLElement): void => {
//       const rect = container.getBoundingClientRect();

//       const elementCenter = rect.top + rect.height / 2;
//       const viewportCenter = window.innerHeight / 2;

//       const distance = elementCenter - viewportCenter;
//       const offset = distance * speed;

//       element.style.transform =
//         axis === 'y'
//           ? `translateY(${-offset}px)`
//           : `translateX(${-offset}px)`;
//     };

//     const handleScroll = (): void => {
//       updateParallax(target);
//     };

//     window.addEventListener('scroll', handleScroll, {
//       passive: true,
//     });

//     handleScroll();

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       target.style.transform = '';
//     };
//   }, [containerRef, targetRef, speed, isActive, axis]);
// }

// export default useParallax;


interface ParallaxLayer {
  ref: RefObject<HTMLElement | null>;
  speed: number;
  axis?: ParallaxAxis;
}

interface UseParallaxOptions {
  containerRef: RefObject<HTMLElement | null>;
  layers: ParallaxLayer[];
  isActive?: boolean;
}

export function useParallax({
  containerRef,
  layers,
  isActive = true,
}: UseParallaxOptions): void {
  useEffect(() => {
    const container = containerRef.current;

    if (!container || !isActive) return;

    const mobileMedia = window.matchMedia('(max-width: 768px)');
    const motionMedia = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let rafId: number | null = null;

    const resetLayers = (): void => {
      layers.forEach(({ ref }) => {
        ref.current?.style.setProperty('--parallax-x', '0px');
        ref.current?.style.setProperty('--parallax-y', '0px');
      });
    };

    const updateParallax = (): void => {
      rafId = null;

      if (mobileMedia.matches || motionMedia.matches) {
        resetLayers();
        return;
      }

      const rect = container.getBoundingClientRect();

      const containerCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;

      const distance = containerCenter - viewportCenter;

      layers.forEach(({ ref, speed, axis = 'y' }) => {
        const element = ref.current;

        if (!element) return;

        const offset = -distance * speed;

        element.style.setProperty(
          '--parallax-x',
          axis === 'x' ? `${offset}px` : '0px'
        );

        element.style.setProperty(
          '--parallax-y',
          axis === 'y' ? `${offset}px` : '0px'
        );
      });
    };

    const requestUpdate = (): void => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    requestUpdate();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }

      resetLayers();
    };
  }, [containerRef, layers, isActive]);
}

export default useParallax;