import { Skill } from "../model/skills.types";
import SkillProgress from "../SkillProgress/SkillProgress";
import styles from "./SkillItem.module.scss";

interface SkillItemProps {
  skill: Skill;
  color: string;
  shadow: string;
  index: number;
  className?: string;
  isVisible: boolean;
}

function SkillItem({
  skill,
  color,
  shadow,
  index,
  isVisible,
  className = ''
}: SkillItemProps) {

  const classes = [
    styles.skillItem,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <div className={styles.skillItem__info}>
        <span className={styles.skillItem__label}>
          {skill.label}
        </span>

        <span className={styles.skillItem__percentage}>
          {skill.percentage}%
        </span>
      </div>

      <SkillProgress
        color={color}
        shadow={shadow}
        percentage={skill.percentage}
        delay={index * 100}
        isVisible={isVisible}
      />
    </div>
  );
}

export default SkillItem;