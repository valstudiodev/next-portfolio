'use client';

import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

function useIntersectionObserver<T extends HTMLElement = HTMLElement>({
  threshold = 0,
  root = null,
  rootMargin = '0px',
  triggerOnce = false
}: UseIntersectionObserverOptions = {}) {
  const elementRef = useRef<T | null>(null);

  const [isIntersecting, setIsIntersecting] = useState(false);
  // const [visibleElements, setVisibleElements] = useState < Set<Element>();

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(
          (entry) => entry.target === element
        )

        if (!entry) return

        if (entry.isIntersecting) {
          setIsIntersecting(true)

          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false)
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, triggerOnce]);

  return {
    ref: elementRef,
    isIntersecting,
  };
}

export default useIntersectionObserver;
