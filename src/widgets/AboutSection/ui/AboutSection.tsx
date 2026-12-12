import { Section } from "@/shared/ui/Section";
import styles from "./AboutSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import ParallaxPractice from "@/widgets/ParallaxPractice/ParallaxPractice";
import { UserRoundCheck } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
// import DomPractice from "@/widgets/Test/DomPractice";

interface AboutSectionProps {
  className?: string;
}

function AboutSection({
  className = ''
}: AboutSectionProps) {

  const classes = [
    styles.aboutSection,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Section
      aria-labelledby="about-title"
      id='about'
      className={classes}
      data-stacking-section
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.aboutSection__container}>
        <SectionHeading
          label="who i am"
          title="About"
          titleLabel="me"
          labelIcon={<UserRoundCheck size={18} />}
        />

      </Container>
    </Section>
  );
}

export default AboutSection;