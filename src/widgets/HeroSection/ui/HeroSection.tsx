import { Section } from "@/shared/ui/Section";
import styles from "./HeroSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { getTranslations } from "next-intl/server";
import { ButtonBasic } from "@/shared/ui/ButtonBasic";
import HeroBackground from "../../../shared/ui/Background/ui/HeroBackground";
import { HeroContent } from "../HeroContent";
import { FloatingElements } from "@/shared/ui/FloatingElements";
import { floatingElementData } from "@/shared/ui/FloatingElements/model/floatingElements.data";

interface HeroSectionProps {
  className?: string;
}

async function HeroSection({
  className = ''
}: HeroSectionProps) {

  const t = await getTranslations('HomePage');

  const classes = [
    styles.heroSection,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Section
      className={classes}
      data-stacking-section
    >
      <HeroBackground />
      <FloatingElements
        elements={floatingElementData}
      />
      <Container
        data-stacking-content
        className={styles.heroSection__container}>

        <HeroContent
          className={styles.heroSection__content}
        />
      </Container>
    </Section>
  );
}

export default HeroSection;