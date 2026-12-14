import { Section } from "@/shared/ui/Section";
import styles from "./AboutSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import ParallaxPractice from "@/widgets/ParallaxPractice/ParallaxPractice";
import { UserRoundCheck } from "lucide-react";
import HeroBackground from "@/widgets/HeroSection/HeroBackground/HeroBackground";
import { ProfessionalProfile } from "../ProfessionalProfile";
import { AboutInfoDetails } from "../AboutInfoDetails";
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
      data-stacking-content-sized
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.aboutSection__container}>
        <div className={styles.aboutSection__animation}>
          <div className={styles.aboutSection__stage}>
            <SectionHeading
              label="who i am"
              title="About"
              titleLabel="me"
              section='about'
              labelIcon={<UserRoundCheck size={18} />}
            />

            <div className={styles.aboutSection__content}>
              <ProfessionalProfile className={styles.aboutSection__profile} />
              <AboutInfoDetails className={styles.aboutSection__info} />
            </div>

          </div>
        </div>
      </Container>
    </Section>
  );
}

export default AboutSection;