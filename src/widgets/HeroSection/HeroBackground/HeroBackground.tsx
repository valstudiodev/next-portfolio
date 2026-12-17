'use client'

import { useMemo, useRef } from 'react';
import './heroBackground.scss'
import useParallax from '@/shared/hooks/useParallax';

interface HeroBackgroundProps {
  className?: string;
}

function HeroBackground({
  className = ''
}: HeroBackgroundProps) {

  const heroBackground = 'hero-background'

  const containerRef = useRef<HTMLDivElement>(null);

  const orbsRef = useRef<HTMLDivElement>(null);
  const centerGlowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const layers = useMemo(
    () => [
      { ref: orbsRef, speed: 0.12 },
      { ref: centerGlowRef, speed: 0.2 },
      { ref: gridRef, speed: 0.08 },
    ],
    []
  );

  useParallax({
    containerRef,
    layers,
  });

  return (
    <div
      ref={containerRef}
      className={`${heroBackground} ${className}`}
      aria-hidden="true">
      <div
        ref={orbsRef}
        className={`${heroBackground}__orbs`}>
        <div className={`${heroBackground}__orb ${heroBackground}__orb--teal`} />
        <div className={`${heroBackground}__orb ${heroBackground}__orb--green`} />
        <div className={`${heroBackground}__orb ${heroBackground}__orb--lime`} />
      </div>

      <div
        ref={centerGlowRef}
        className={`${heroBackground}__center-glow`}>

      </div>

      <div
        ref={gridRef}
        className={`${heroBackground}__grid`}>

      </div>


      <div className={`${heroBackground}__overlay`}>

      </div>
    </div>
  );
}

export default HeroBackground;



