'use client'

import Image from 'next/image';
import './parallaxPractice.scss'
import { useEffect, useRef } from 'react';
import useIntersectionObserver from '@/shared/hooks/useIntersectionObserver';
import useParallax from '@/shared/hooks/useParallax';


function ParallaxPractice() {

  const {
    ref: cardRef,
    isIntersecting
  } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
    root: null,
    rootMargin: '0px 0px 0px 0px',
  })

  const imageRef = useRef<HTMLImageElement | null>(null);

  useParallax({
    containerRef: cardRef,
    targetRef: imageRef,
    speed: 0.2,
    isActive: isIntersecting,
  });



  return (
    <div className='wrap'>

      <div
        ref={cardRef}
        className='parallax-card'>
        <div className='parallax-card__image-wrapper'>
          <Image
            ref={imageRef}
            src='/images/projects/ecobazar.png'
            alt='image'
            sizes="(max-width: 768px) 100vw, 50vw"
            fill
            className='parallax-card__image'
          />
        </div>
      </div>

      {/* <div
        ref={ref}
        className={`box-test ${isIntersecting ? 'visible' : ''}`}>

      </div> */}

    </div>

  );
}

export default ParallaxPractice;