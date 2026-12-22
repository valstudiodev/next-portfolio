'use client'

import { useRef } from 'react';
import './heroBackground.scss'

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



