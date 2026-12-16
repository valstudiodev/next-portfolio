'use client'

import { RefObject, useEffect } from "react";

// interface UseStackingEffectOptions {
//   containerRef: RefObject<HTMLElement | null>;
//   isActive?: boolean;
//   minScale?: number;
//   maxScale?: number;
//   containerAttribute?: string;
//   sectionAttribute?: string;
// }

// const clamp = (
//   value: number,
//   min: number,
//   max: number
// ) => Math.min(Math.max(value, min), max)

// function useStackingEffect({
//   containerRef,
//   isActive = true,
//   minScale = 0.9,
//   maxScale = 1,
//   containerAttribute = 'data-stacking',
//   sectionAttribute = 'data-stacking-section',
// }: UseStackingEffectOptions): void {
//   useEffect(() => {
//     const container = containerRef.current

//     if (!container || !isActive) return
//     if (minScale < 0 || maxScale < minScale) return
//     if (!container.hasAttribute(containerAttribute)) return

//     const sections = Array.from(container.querySelectorAll<HTMLElement>(`[${sectionAttribute}]`))

//     if (sections.length < 2) return

//     let rafId = 0

//     const update = () => {
//       const viewportHeight = window.innerHeight

//       sections.forEach((section, index) => {
//         const nextSection = sections[index + 1]

//         if (!nextSection) return

//         const nextTop = nextSection.getBoundingClientRect().top

//         const progress = clamp(
//           (viewportHeight - nextTop) / viewportHeight,
//           0,
//           1
//         )

//         const scale = maxScale - progress * (maxScale - minScale)

//         const opacity = 1 - progress * 0.2;

//         section.style.setProperty(
//           '--stack-progress',
//           String(progress)
//         )

//         section.style.setProperty(
//           '--card-scale',
//           String(scale)
//         )

//         section.style.setProperty(
//           '--card-opacity',
//           String(opacity));
//       });

//       rafId = 0
//     }

//     const handleScroll = () => {
//       if (rafId) return

//       rafId = requestAnimationFrame(update)
//     }

//     update()

//     window.addEventListener('scroll', handleScroll, {
//       passive: true
//     })

//     window.addEventListener('resize', handleScroll)

//     return () => {
//       window.removeEventListener('scroll', handleScroll)
//       window.removeEventListener('resize', handleScroll)

//       cancelAnimationFrame(rafId)

//       sections.forEach((section) => {
//         section.style.removeProperty('--stack-progress')
//         section.style.removeProperty('--card-scale')
//         section.style.removeProperty('--card-opacity');
//       });
//     }

//   }, [
//     containerRef,
//     minScale,
//     maxScale,
//     isActive,
//     containerAttribute,
//     sectionAttribute
//   ]);
// }

// export default useStackingEffect;


interface UseStackingEffectOptions {
  containerRef: RefObject<HTMLElement | null>;
  isActive?: boolean;
  minScale?: number;
  maxScale?: number;
  containerAttribute?: string;
  sectionAttribute?: string;
}

const clamp = (
  value: number,
  min: number,
  max: number
) => Math.min(Math.max(value, min), max);

function useStackingEffect({
  containerRef,
  isActive = true,
  minScale = 0.8,
  maxScale = 1,
  containerAttribute = 'data-stacking',
  sectionAttribute = 'data-stacking-section',
}: UseStackingEffectOptions): void {
  useEffect(() => {
    const container = containerRef.current;

    if (!container || !isActive) return;
    if (minScale < 0 || maxScale < minScale) return;
    if (!container.hasAttribute(containerAttribute)) return;

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>(
        `[${sectionAttribute}]`
      )
    );

    if (sections.length < 2) return;

    let rafId = 0;

    const update = () => {
      const viewportHeight = window.innerHeight;

      sections.forEach((section, index) => {
        const nextSection = sections[index + 1];

        if (!nextSection) return;

        const nextTop = nextSection.getBoundingClientRect().top;

        const progress = clamp(
          (viewportHeight - nextTop) / viewportHeight,
          0,
          1
        );

        // Allow individual scale configuration per section.
        const customMinScale = Number(
          section.dataset.stackingMinScale
        );

        const sectionMinScale = Number.isFinite(customMinScale)
          ? clamp(customMinScale, 0, maxScale)
          : minScale;

        const scale =
          maxScale - progress * (maxScale - sectionMinScale);

        const opacity = 1 - progress * 0.2;

        section.style.setProperty(
          '--stack-progress',
          String(progress)
        );

        // Avoid unnecessary scale updates.
        if (sectionMinScale === maxScale) {
          section.style.removeProperty('--card-scale');
        } else {
          section.style.setProperty(
            '--card-scale',
            String(scale)
          );
        }

        section.style.setProperty(
          '--card-opacity',
          String(opacity)
        );
      });

      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId) return;

      rafId = requestAnimationFrame(update);
    };

    update();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);

      cancelAnimationFrame(rafId);

      sections.forEach((section) => {
        section.style.removeProperty('--stack-progress');
        section.style.removeProperty('--card-scale');
        section.style.removeProperty('--card-opacity');
      });
    };
  }, [
    containerRef,
    minScale,
    maxScale,
    isActive,
    containerAttribute,
    sectionAttribute,
  ]);
}

export default useStackingEffect