import { SectionHeading } from "@/shared/ui/SectionHeading";
import AdvantagesList from "../AdvantagesList/AdvantagesList";
import { ProgressTrack } from "../ProgressTrack/ProgressTrack";
import styles from "./Advantages.module.scss";
import { useTranslations } from "next-intl";
import { CodeXml } from "lucide-react";
import { Section } from "@/shared/ui/Section";
import { Container } from "@/shared/ui/Container";
import { HeroBackground } from "@/shared/ui/Background";

interface AdvantagesProps {
  className?: string;
}

function Advantages({
  className = ''
}: AdvantagesProps) {

  const t = useTranslations('AdvantagesSection')

  const classes = [
    styles.advantages,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Section
      aria-labelledby="advantages-title"
      id='advantages'
      className={classes}
      data-stacking-section
    // data-stacking-content-sized
    // data-stacking-min-scale="1"
    >
      <HeroBackground />
      <Container
        data-stacking-content
        className={styles.advantages__container}>

        <SectionHeading
          label={t('label')}
          title={t('title')}
          titleLabel={t('titleLabel')}
          labelIcon={<CodeXml size={18} />}
          className={styles.advantages__heading}
          section='advantages'
        />

        <div className={styles.advantages__body}>
          <ProgressTrack />

          <AdvantagesList />
        </div>
      </Container>
    </Section>
  );
}

export default Advantages;