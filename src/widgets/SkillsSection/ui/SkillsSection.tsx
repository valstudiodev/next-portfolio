import { Section } from "@/shared/ui/Section";
import styles from "./SkillsSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { Toolbox } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
// import ParallaxPractice from "@/widgets/ParallaxPractice/ParallaxPractice";

interface SkillsSectionProps {
  className?: string;
}

function SkillsSection({
  className = ''
}: SkillsSectionProps) {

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
          label="toolkit"
          title="my"
          titleLabel="skills"
          labelIcon={<Toolbox size={18} />}
        />

        {/* <ParallaxPractice /> */}
      </Container>
    </Section>
  );
}

export default SkillsSection;