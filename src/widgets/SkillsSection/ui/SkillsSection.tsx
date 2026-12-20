'use client'

import { Section } from "@/shared/ui/Section";
import styles from "./SkillsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Toolbox } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
import { useTranslations } from "next-intl";
import SkillsGrid from "../SkillsGrid/SkillsGrid";
import useStackingEffect from "@/shared/hooks/useStackingEffect";
import { useRef } from "react";

interface SkillsSectionProps {
  className?: string;
}

function SkillsSection({
  className = ''
}: SkillsSectionProps) {

  const t = useTranslations('SkillsSection')

  const containerRef = useRef<HTMLElement>(null)

  useStackingEffect({
    containerRef,
    minScale: 0.8,
    maxScale: 1
  })

  const classes = [
    styles.skillsSection,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Section
      id="skills"
      className={classes}
      aria-labelledby="skills-title"
      data-stacking-section
      data-stacking-content-sized
      data-skills
      data-stacking-min-scale="1"
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.skillsSection__container}>
        <SectionHeading
          id="skills-title"
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          description={t('description')}
          labelIcon={<Toolbox size={18} />}
          section='skills'
        />

        <SkillsGrid />
      </Container>
    </Section>
  );
}

export default SkillsSection;