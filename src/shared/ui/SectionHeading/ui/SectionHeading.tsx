import { ReactNode } from "react";
import styles from "./SectionHeading.module.scss";
// import { getTranslations } from "next-intl/server";
import { FolderOpen, FolderCog, BriefcaseBusiness, FolderUsers } from "lucide-react";

export type TitleType =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'

export type SectionHeadingVariant = 'centered' | 'left' | 'right'

export type SectionHeadingSection = 'about' | 'projects' | 'contacts' | 'skills' | 'advantages'

interface SectionHeadingProps {
  label: string;
  title: string;
  index?: number;
  titleLabel?: string;
  className?: string;
  titleType?: TitleType;
  variant?: SectionHeadingVariant;
  labelIcon?: ReactNode;
  section?: SectionHeadingSection;
  description?: string;
  id?: string;
}


function SectionHeading({
  label,
  title,
  titleLabel,
  index,
  labelIcon,
  titleType: Title = 'h2',
  className = '',
  section,
  description,
  variant = 'centered'
}: SectionHeadingProps) {

  // const t = await getTranslations('')

  const combinedClasses = [
    styles.sectionHeading,
    styles[`sectionHeading--${variant}`],
    styles[`sectionHeading--${section}`],
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={combinedClasses}>
      <div className={styles['sectionHeading__label-wrap']}>
        {labelIcon && (
          <span
            aria-hidden='true'
            className={styles.sectionHeading__icon}>
            {labelIcon}
          </span>
        )}
        {index !== undefined && (
          <span>{String(index + 1).padStart(2, '0')} - </span>
        )}
        <span className={styles['sectionHeading__label']}>
          {label}
        </span>
      </div>
      <Title className={styles.sectionHeading__title} >
        {title}
        {titleLabel && (
          <span className={styles.sectionHeading__accent}>
            {titleLabel}
          </span>
        )}
      </Title>
      {description && (
        <p className={styles.sectionHeading__description}>
          {description}
        </p>
      )}
    </div >
  );
}

export default SectionHeading;