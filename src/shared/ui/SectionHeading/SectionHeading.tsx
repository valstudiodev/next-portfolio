import styles from "@/shared/ui/SectionHeading/SectionHeading.module.scss";
// import { getTranslations } from "next-intl/server";

export type TitleType =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'

export type SectionHeadingVariant = 'centered' | 'left' | 'right'

interface SectionHeadingProps {
  label: string;
  title: string;
  index?: number;
  titleLabel?: string;
  className?: string;
  titleType?: TitleType;
  variant?: SectionHeadingVariant;
}

function SectionHeading({
  label,
  title,
  titleLabel,
  index,
  titleType: Title = 'h2',
  className = '',
  variant = 'centered'
}: SectionHeadingProps) {

  // const t = await getTranslations('')

  const combinedClasses = [
    styles.sectionHeading,
    styles[`sectionHeading--${variant}`],
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={combinedClasses}>
      <span className={styles.sectionHeading__label}>
        {index !== undefined && (
          <span>{String(index + 1).padStart(2, '0')} - </span>
        )}
        {label}
      </span>
      <Title className={styles.sectionHeading__title} >
        {title}
        {titleLabel && (
          <span className={styles.sectionHeading__accent}>
            {titleLabel}
          </span>
        )}
      </Title>
    </div >

  );
}

export default SectionHeading;