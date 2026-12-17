import { skillsData } from "../model/skills.data";
import SkillCard from "../SkillCard/SkillCard";
import styles from "./SkillsGrid.module.scss";

function SkillsGrid() {
  return (
    <div className={styles.skillsGrid}>
      {skillsData.map((category) => (
        <SkillCard
          key={category.id}
          category={category}
        />
      ))}
    </div>
  );
}

export default SkillsGrid;