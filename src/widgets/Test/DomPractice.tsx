'use client'

import { useEffect, useRef, useState } from 'react';
// import { useEffect } from 'react';
import './test.scss'

type ElementRect = {
  width: number;
  height: number;
  top: number;
  left: number;
  right: number;
  bottom: number;
};

function getDocumentPosition(element: HTMLElement) {
  const rect = element.getBoundingClientRect();

  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
    width: rect.width,
    height: rect.height,
  };
}

function DomPractice() {

  const elementRef = useRef<HTMLDivElement | null>(null);
  const [rect, setRect] = useState<ElementRect | null>(null);

  useEffect(() => {
    const element = elementRef.current

    if (!element) {
      return
    }

    const updateRect = (): void => {
      const value = element.getBoundingClientRect()

      setRect({
        width: value.width,
        height: value.height,
        top: value.top,
        left: value.left,
        right: value.right,
        bottom: value.bottom
      })
    }

    updateRect()

    window.addEventListener('resize', updateRect)
    window.addEventListener('scroll', updateRect)

    return () => {
      window.removeEventListener('resize', updateRect)
      window.removeEventListener('scroll', updateRect)
    }

  }, []);

  // if (rect) {
  //   console.log("Від viewport зверху:", rect.top);
  //   console.log("Від viewport зліва:", rect.left);

  // }



  return (
    <section className="dom-practice">

      <div className=''></div>

      <h2 className="dom-practice__title">
        DOM Practice
      </h2>

      <div
        ref={elementRef}
        className='box'>

      </div>



      {/* <div className="dom-practice__card" data-status="inactive">
        <p className="dom-practice__text">
          Hello DOM!
        </p>

        <input
          className="dom-practice__input"
          type="text"
          defaultValue="Next.js"
        />

        <button
          onClick={handleClick}
          type='button'
          className="dom-practice__button">
          Click me
        </button>

        <div
          onMouseMove={handleMouseMove}
          className='div'></div>
      </div> */}
    </section>
  );
}

export default DomPractice;