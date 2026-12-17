'use client'

import useIntersectionObserver from "@/shared/hooks/useIntersectionObserver";
import { SkillCategory, SkillIconName } from "../model/skills.types";
import SkillItem from "../SkillItem/SkillItem";
import styles from "./SkillCard.module.scss";
import { LucideIcon } from "lucide-react";
import {
  Code2,
  Layers,
  Database,
  Wrench,
} from 'lucide-react';

interface SkillCardProps {
  category: SkillCategory;
  className?: string;
}

const iconMap: Record<SkillIconName, LucideIcon> = {
  code: Code2,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

function SkillCard({
  category,
  className = ''
}: SkillCardProps) {

  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: false,
  })

  const Icon = iconMap[category.icon]

  const classes = [
    styles.skillCard,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      ref={ref}
      style={{
        '--skill-color': category.color,
        '--shadow': category.shadow
      } as React.CSSProperties}
      className={classes}>
      <div className={styles.skillCard__inner}>
        <div className={styles.skillCard__header}>
          <div
            className={styles.skillCard__icon}
            style={{
              '--icon-color': category.color,
              '--icon-shadow': category.shadow
            } as React.CSSProperties}
          >
            <Icon
              size={30}
              color={category.color}
            />
          </div>
          <span className={styles.skillCard__label}>
            {category.title}
          </span>
        </div>

        <ul className={styles.skillCard__list}>
          {category.skills.map((skill, index) => (
            <li
              key={skill.id}
              className={styles.skillCard__item}
            >
              <SkillItem
                skill={skill}
                color={category.color}
                shadow={category.shadow}
                index={index}
                isVisible={isIntersecting}
              />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default SkillCard;