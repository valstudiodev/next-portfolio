import styles from "./HeroContent.module.scss";
import { useTranslations } from "next-intl";
import { ButtonBasic } from "@/shared/ui/ButtonBasic";
import { ArrowDownToLine } from "lucide-react";
import { AnimatedText } from "@/shared/animations/Animation-text-typing/ui/AnimationTextTyping";
import { socialMediaConfig } from "@/shared/ui/SocialMedia/config/socialMedia.config";
import { SocialMedia } from "@/shared/ui/SocialMedia";
import { ChevronDown } from "lucide-react";

interface HeroContentProps {
  className?: string;
}

function HeroContent({
  className = ''
}: HeroContentProps) {

  const t = useTranslations('HomePage')
  const heroT = useTranslations('HeroSection')
  const btnT = useTranslations('Buttons')

  const classes = [
    styles.heroContent,
    className
  ]
    .filter(Boolean)
    .join(' ')

  const item = socialMediaConfig[0]

  return (
    <div className={classes}>
      <div className={styles.heroContent__inner}>

        <h1 className={styles.heroContent__title}>
          <div className={styles.heroContent__titlewrap}>
            {t('titlePrefix')} <span>{t('name')}</span>
          </div>
        </h1>

        <p className={styles.heroContent__label}>
          <span className={styles['heroContent__label-wrap']}>
            {heroT('animatedText')}
          </span>
        </p>

        <p className={styles.heroContent__description}>
          {t('description')}
        </p>

        <div className={styles.heroContent__actions}>
          <ButtonBasic
            className={styles.heroContent__button}
          >
            {btnT('letsTalk')}
          </ButtonBasic>
          <ButtonBasic
            variant='secondary'
            leftIcon={<ArrowDownToLine size={18} />}
            className={styles.heroContent__button}
          >
            Preview CV
          </ButtonBasic>
        </div>

        <SocialMedia />

        <ChevronDown
          className={styles.heroContent__chevron}
          size={30} />
      </div>
    </div>
  );
}

export default HeroContent;