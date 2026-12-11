'use client';

import useStackingEffect from '@/shared/hooks/useStackingEffect';
import { useRef, type ReactNode } from 'react';
import "./stackingWrapper.scss";

interface StackingWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function StackingWrapper({
  children,
  className = '',
}: StackingWrapperProps) {
  const stackingWrapper = 'stacking-wrapper'

  const containerRef = useRef<HTMLDivElement | null>(null);

  useStackingEffect({
    containerRef,
    minScale: 0.8,
    maxScale: 1,
  });

  return (
    <div
      ref={containerRef}
      className={`${stackingWrapper} ${className}`}
      data-stacking
    >
      {children}
    </div>
  );
}