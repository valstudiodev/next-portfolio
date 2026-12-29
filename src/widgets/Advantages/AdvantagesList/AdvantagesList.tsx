'use client'

import { useRef } from "react";
import AdvantageItem from "../AdvantagesItem/AdvantageItem";
import { advantagesData } from "../model/advantages.data";
import './advantagesList.scss';
import useScrollAnimation from "@/shared/hooks/useScrollAnimation";
interface AdvantagesListProps {
  className?: string;
}

function AdvantagesList({
  className = ''
}: AdvantagesListProps) {
  const advantagesList = 'advantages-list'

  const elementRef = useRef<HTMLUListElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })

  return (
    <ul
      ref={elementRef}
      className={`${advantagesList} ${className} ${isVisible ? 'visible' : ''}`}>
      {advantagesData.map((item, index) => (
        <li
          key={item.id}
          className={`${advantagesList}__item`}
          style={{ '--index': index } as React.CSSProperties}
        >
          <AdvantageItem item={item} />
        </li>
      ))}
    </ul>
  );
}

export default AdvantagesList;