'use client'
import { useEffect, useRef, useState } from 'react';

interface UseActiveAdvantageOptions {
  selector?: string;
}

// export function useActiveAdvantage({
//   selector = '[data-advantage-item]',
// }: UseActiveAdvantageOptions = {}) {
//   const [activeId, setActiveId] = useState<number | null>(null);

//   useEffect(() => {
//     const elements = document.querySelectorAll<HTMLElement>(selector);

//     if (!elements.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visibleEntries = entries.filter(
//           (entry) => entry.isIntersecting
//         );

//         if (!visibleEntries.length) return;

//         const activeEntry = visibleEntries.reduce((closest, current) => {
//           const closestRect = closest.boundingClientRect;
//           const currentRect = current.boundingClientRect;

//           const viewportCenter = window.innerHeight / 2;

//           const closestDistance = Math.abs(
//             closestRect.top + closestRect.height / 2 - viewportCenter
//           );

//           const currentDistance = Math.abs(
//             currentRect.top + currentRect.height / 2 - viewportCenter
//           );

//           return currentDistance < closestDistance ? current : closest;
//         });

//         const id = Number(
//           (activeEntry.target as HTMLElement).dataset.advantageId
//         );

//         if (Number.isFinite(id)) {
//           setActiveId(id);
//         }
//       },
//       {
//         threshold: 0,
//         rootMargin: '-40% 0px -40% 0px',
//       }
//     );

//     elements.forEach((element) => observer.observe(element));

//     return () => observer.disconnect();
//   }, [selector]);

//   return activeId;
// }


export function useActiveAdvantage() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [visibleIds, setVisibleIds] = useState<Set<number>>(
    () => new Set()
  );

  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const list = listRef.current;

    if (!list) return;

    const items = Array.from(
      list.querySelectorAll<HTMLElement>('[data-advantage-item]')
    );

    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = Number(
            (entry.target as HTMLElement).dataset.advantageId
          );

          if (Number.isNaN(id)) return;

          // Reveal card only once.
          setVisibleIds((current) => {
            if (current.has(id)) return current;

            const next = new Set(current);
            next.add(id);

            return next;
          });

          // Update active card.
          setActiveId(id);
        });
      },
      {
        root: null,
        threshold: 0.2,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return {
    activeId,
    visibleIds,
    listRef,
  };
}