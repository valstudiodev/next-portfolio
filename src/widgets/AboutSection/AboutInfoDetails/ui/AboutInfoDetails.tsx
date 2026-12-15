import Image from "next/image";
import { aboutInfoDetailsData } from "../data/aboutinfoDetails.data";
import styles from "./AboutInfoDetails.module.scss";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";

interface AboutInfoDetailsProps {
  className?: string;
}

function AboutInfoDetails({
  className = ''
}: AboutInfoDetailsProps) {

  const t = useTranslations('AboutInfoDetails')

  const {
    logo,
    heading,
    profession,
    location,
    strengths,
    stacks
  } = aboutInfoDetailsData;

  const classes = [
    styles.aboutInfoDetails,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={classes}>
      <div
        className={styles.aboutInfoDetails__header}
        style={{ '--index': 0 } as React.CSSProperties}
        data-reveal-text
      >
        <div className={styles.aboutInfoDetails__logo}>
          {logo}
        </div>
        <div className={styles.aboutInfoDetails__heading}>
          <h4 className={styles.aboutInfoDetails__title}>
            {t(heading.name)}
          </h4>
          <p className={styles.aboutInfoDetails__description}>
            {t(heading.description)}
          </p>
        </div>
      </div>
      <div className={styles.aboutInfoDetails__body}>
        <span
          className={styles.aboutInfoDetails__profession}
          style={{ '--index': 1 } as React.CSSProperties}
          data-reveal-text
        >
          {t(profession)}
        </span>
        <div
          className={styles.aboutInfoDetails__location}
          style={{ '--index': 2 } as React.CSSProperties}
          data-reveal-text
        >
          <span
            aria-hidden='true'
            className={styles['aboutInfoDetails__location-icon']}>
            <MapPin size={20} />
          </span>
          <div className={styles['aboutInfoDetails__location-wrap']}>
            <span>{t(location.city)}</span>,
            <span>{t(location.country)}</span>
          </div>
        </div>
        <ul
          className={styles.aboutInfoDetails__strengths}
          style={{ '--index': 3 } as React.CSSProperties}
          data-reveal-text
        >
          {strengths.map((item) => (
            <li
              key={item.id}
              className={`${styles.aboutInfoDetails__strengths}-item`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <ul
        className={styles.aboutInfoDetails__list}
        style={{ '--index': 4 } as React.CSSProperties}
        data-reveal-text
      >
        {stacks.map(({ id, name, icon }, index) => {
          const isImage = icon.endsWith('.svg')

          return (
            <li
              key={id}
              className={styles.aboutInfoDetails__listItem}
              aria-label={name}
              title={name}
            // style={{ '--index': index } as React.CSSProperties}

            >
              <span
                className={styles.aboutInfoDetails__icon}
                aria-hidden='true'
              >
                {isImage ? (
                  <Image
                    src={icon}
                    alt=""
                    width={36}
                    height={36}
                    className={styles.aboutInfoDetails__image}
                  />
                ) : (
                  icon
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </article>
  );
}

export default AboutInfoDetails;