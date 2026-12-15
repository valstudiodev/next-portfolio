import { Section } from "@/shared/ui/Section";
import styles from "./SkillsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Toolbox } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
import { useTranslations } from "next-intl";
// import ParallaxPractice from "@/widgets/ParallaxPractice/ParallaxPractice";

interface SkillsSectionProps {
  className?: string;
}

function SkillsSection({
  className = ''
}: SkillsSectionProps) {

  const t = useTranslations('SkillsSection')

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
      data-stacking-section
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.skillsSection__container}>
        <SectionHeading
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          description={t('description')}
          labelIcon={<Toolbox size={18} />}
        />
      </Container>
    </Section>
  );
}

export default SkillsSection;