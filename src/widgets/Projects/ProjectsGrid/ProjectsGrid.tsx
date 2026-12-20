import { ProjectCard } from "@/entities";
import styles from "./ProjectsGrid.module.scss";
import { ProjectCardData } from "@/entities/project-card/model/project-card.type";
import useIntersectionObserver from "@/shared/hooks/useIntersectionObserver";
import { useRef } from "react";
import useParallax from "@/shared/hooks/useParallax";
import { SquareChevronsDown, MoveRight } from "lucide-react";

interface ProjectsGridProps {
  projects: ProjectCardData[];
  className?: string;
}

function ProjectsGrid({
  projects,
  className = ''
}: ProjectsGridProps) {

  const classes = [
    styles.projectsGrid,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      data-projects-pin
      className={classes}>
      <div className={styles.projectsGrid__wrap}>
        <ul
          data-projects-track
          className={styles.projectsGrid__list}>
          {projects.map((project) => (
            <li
              className={styles.projectsGrid__item}
              key={project.id}
            >
              <ProjectCard
                project={project} />
            </li>
          ))}
        </ul>


        <div className={styles.projectsGrid__progress}>
          <span className={styles.projectsGrid__scroll}>
            <SquareChevronsDown size={24} />
          </span>
          <div className={styles['projectsGrid__progress-wrap']}>
            <div className={styles['projectsGrid__progress-bar']}></div>
          </div>
        </div>

      </div>


    </div>
  );
}

export default ProjectsGrid;