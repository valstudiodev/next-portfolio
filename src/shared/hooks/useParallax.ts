'use client';

import { RefObject, useEffect } from 'react';

type ParallaxAxis = 'x' | 'y';

interface UseParallaxOptions {
  containerRef: RefObject<HTMLElement | null>;
  targetRef: RefObject<HTMLElement | null>;
  speed?: number;
  isActive: boolean;
  axis?: ParallaxAxis;
}

function useParallax({
  containerRef,
  targetRef,
  speed = 0.2,
  axis = 'y',
  isActive,
}: UseParallaxOptions): void {
  useEffect(() => {
    const container = containerRef.current;
    const target = targetRef.current;

    if (!container || !target || !isActive) return;

    const updateParallax = (element: HTMLElement): void => {
      const rect = container.getBoundingClientRect();

      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;

      const distance = elementCenter - viewportCenter;
      const offset = distance * speed;

      element.style.transform =
        axis === 'y'
          ? `translateY(${-offset}px)`
          : `translateX(${-offset}px)`;
    };

    const handleScroll = (): void => {
      updateParallax(target);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      target.style.transform = '';
    };
  }, [containerRef, targetRef, speed, isActive, axis]);
}

export default useParallax;