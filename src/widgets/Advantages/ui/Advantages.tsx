import { SectionHeading } from "@/shared/ui/SectionHeading";
import AdvantagesList from "../AdvantagesList/AdvantagesList";
import { ProgressTrack } from "../ProgressTrack/ProgressTrack";
import styles from "./Advantages.module.scss";
import { useTranslations } from "next-intl";
import { CodeXml } from "lucide-react";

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
    <div className={classes}>

      <SectionHeading
        label={t('label')}
        title={t('title')}
        titleLabel={t('titleLabel')}
        labelIcon={<CodeXml size={18} />}
        className={styles.advantages__heading}
      />

      <div className={styles.advantages__body}>
        <ProgressTrack />

        <AdvantagesList />
      </div>

    </div>
  );
}

export default Advantages;