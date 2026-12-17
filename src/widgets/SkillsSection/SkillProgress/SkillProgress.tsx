import styles from "./SkillProgress.module.scss";

interface SkillProgressProps {
  percentage: number;
  color: string;
  shadow: string;
  delay?: number;
  isVisible: boolean;
}

function SkillProgress({
  percentage,
  color,
  shadow,
  delay = 0,
  isVisible
}: SkillProgressProps) {

  return (
    <div className={styles.skillProgress}>
      <div
        className={styles.skillProgress__bar}
        data-visible={isVisible}
        style={{
          '--progress-width': `${percentage}%`,
          '--progress-color': color,
          '--progress-delay': `${delay}ms`,
          '--progress-shadow': shadow,
        } as React.CSSProperties}
      >
      </div>
    </div>
  );
}

export default SkillProgress;