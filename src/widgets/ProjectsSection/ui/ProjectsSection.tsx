'use client'

import { Section } from "@/shared/ui/Section";
import styles from "./ProjectsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { projects } from "@/entities/project-card/data/project-card.data";
import ProjectsGrid from "@/widgets/Projects/ProjectsGrid/ProjectsGrid";
import { ProjectsFilters } from "@/features/filter-projects";
import { useState } from "react";
import { ProjectCategory } from "../model/projects.types";
import { projectsData } from "../model/projects.data";
import { FolderOpen } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
import { useTranslations } from "next-intl";

interface ProjectsSectionProps {
  className?: string;
}

function ProjectsSection({
  className = ''
}: ProjectsSectionProps) {

  const t = useTranslations('ProjectsSection')

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const classes = [
    styles.projectsSection,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const filteredProjects = projects.filter(
    (project) => {
      if (activeCategory === 'all') {
        return true
      }

      return project.category === activeCategory
    }
  )

  return (
    <Section
      id="projects"
      className={classes}
      data-stacking-section
      data-stacking-content-sized
      data-stacking-min-scale="1"
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={`${styles.projectsSection__container}`}>
        <SectionHeading
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          description={t('description')}
          labelIcon={<FolderOpen size={18} />}
        />

        <ProjectsFilters
          onCategoryChange={setActiveCategory}
          activeCategory={activeCategory}
        />

        <ProjectsGrid projects={filteredProjects} />
      </Container>
    </Section>
  );
}

export default ProjectsSection;