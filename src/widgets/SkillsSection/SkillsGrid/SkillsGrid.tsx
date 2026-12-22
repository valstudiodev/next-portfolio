import { useEffect, useRef, useState } from "react";
import { skillsData } from "../model/skills.data";
import SkillCard from "../SkillCard/SkillCard";
import useIntersectionObserver from "@/shared/hooks/useIntersectionObserver";
import './skillsGrid.scss';
import useScrollAnimation from "@/shared/hooks/useScrollAnimation";



function SkillsGrid() {
  const skillsGrid = 'skills-grid'

  const elementRef = useRef<HTMLUListElement>(null)

  const isVisible = useScrollAnimation({
    ref: elementRef,
    threshold: 0.2,
    rootMargin: '0px 0px 0px 0px'
  })


  return (
    <ul
      ref={elementRef}
      className={skillsGrid}>
      {skillsData.map((category, index) => (
        <li
          key={category.id}
          style={{ '--index': index } as React.CSSProperties}
          className={`${skillsGrid}__item ${isVisible ? 'visible' : ''}`}
        >
          <SkillCard
            category={category}
            className={`${skillsGrid}__card`}
          />
        </li>
      ))}
    </ul>
  );
}

export default SkillsGrid;