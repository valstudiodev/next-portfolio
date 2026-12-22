import { Section } from "@/shared/ui/Section";
import styles from "./AboutSection.module.scss";
import { Container } from "@/shared/ui/Container";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { UserRoundCheck } from "lucide-react";
import HeroBackground from "@/shared/ui/Background/ui/HeroBackground";
import { ProfessionalProfile } from "../ProfessionalProfile";
import { AboutInfoDetails } from "../AboutInfoDetails";
import { useTranslations } from "next-intl";
import { AboutDescription } from "../AboutDescription";
import { Advantages } from "@/widgets/Advantages";
import { FloatingElements } from "@/shared/ui/FloatingElements";
import { floatingElementData } from "@/shared/ui/FloatingElements/model/floatingElements.data";

interface AboutSectionProps {
  className?: string;
}

function AboutSection({
  className = ''
}: AboutSectionProps) {

  const t = useTranslations('AboutSection')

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
      data-stacking-min-scale="1"
    >
      <HeroBackground />

      <Container
        data-stacking-content
        className={styles.aboutSection__container}>
        <div className={styles.aboutSection__animation}>
          <div className={styles.aboutSection__stage}>
            <SectionHeading
              label={t('label')}
              title={t('title')}
              titleLabel={t('titleLabel')}
              section='about'
              description={t('description')}
              labelIcon={<UserRoundCheck size={18} />}
            />

            <div className={styles.aboutSection__cards}>
              <ProfessionalProfile className={styles.aboutSection__profile} />
              <AboutInfoDetails className={styles.aboutSection__info} />
            </div>

            {/* <AboutDescription /> */}


          </div>
        </div>
      </Container>
    </Section>
  );
}

export default AboutSection;