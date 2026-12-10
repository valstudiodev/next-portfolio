'use client';

import useStackingEffect from '@/shared/hooks/useStackingEffect';
import { useRef, type ReactNode } from 'react';

interface StackingWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function StackingWrapper({
  children,
  className = '',
}: StackingWrapperProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useStackingEffect({
    containerRef,
    minScale: 0.9,
    maxScale: 1,
  });

  return (
    <div
      ref={containerRef}
      className={className}
      data-stacking
    >
      {children}
    </div>
  );
}