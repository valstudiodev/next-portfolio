'use client'

import { RefObject, useEffect, useRef } from 'react';
import './styles.scss'
import useStackingEffect from '@/shared/hooks/useStackingEffect';


const cards = [
  { id: 1, title: 'Hero', color: '#252525' },
  { id: 2, title: 'About', color: '#444' },
  { id: 3, title: 'Projects', color: '#777' },
  { id: 4, title: 'Contacts', color: '#a33' },
];

export default function StackingSections() {

  const containerRef = useRef<HTMLElement>(null)

  useStackingEffect({
    containerRef,
    minScale: 0.8,
    maxScale: 1
  })

  return (
    <main
      ref={containerRef}
      className="stacking">
      {cards.map((card) => (
        <section
          key={card.id}
          className="stacking__section"
          style={{ zIndex: card.id }}
        >
          <div
            className="stacking__content"
            style={{ backgroundColor: card.color }}
          >
            <h2>{card.title}</h2>
          </div>
        </section>
      ))}
    </main>
  );
}