import { useTranslations } from "next-intl";
import styles from "./AboutDescription.module.scss";

interface AboutDescriptionProps {
  className?: string;
}

function AboutDescription({
  className = ''
}: AboutDescriptionProps) {

  const t = useTranslations('AboutPage')

  const descriptions = t.raw('aboutDescription') as string[];

  const classes = [
    styles.aboutDescription,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <div className={styles.aboutDescription__inner}>
        {descriptions.map((text, index) => (
          <p
            key={index}
            className={styles.aboutDescription__text}
            style={{ '--index': index } as React.CSSProperties}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

export default AboutDescription;