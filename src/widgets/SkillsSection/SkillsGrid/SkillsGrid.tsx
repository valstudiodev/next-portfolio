import { skillsData } from "../model/skills.data";
import SkillCard from "../SkillCard/SkillCard";
import styles from "./SkillsGrid.module.scss";
import useStackingEffect from "@/shared/hooks/useStackingEffect";

function SkillsGrid() {



  return (
    <div className={styles.skillsGrid}>
      {skillsData.map((category) => (
        <SkillCard
          key={category.id}
          category={category}
          className={styles.skillsGrid__card}
        />
      ))}
    </div>
  );
}

export default SkillsGrid;