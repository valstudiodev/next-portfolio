import Image from "next/image";
import { aboutInfoDetailsData } from "../data/aboutinfoDetails.data";
import styles from "./AboutInfoDetails.module.scss";

interface AboutInfoDetailsProps {
  className?: string;
}

function AboutInfoDetails({
  className = ''
}: AboutInfoDetailsProps) {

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
            {heading.name}
          </h4>
          <p className={styles.aboutInfoDetails__description}>
            {heading.description}
          </p>
        </div>
      </div>
      <div className={styles.aboutInfoDetails__body}>
        <p
          className={styles.aboutInfoDetails__profession}
          style={{ '--index': 1 } as React.CSSProperties}
          data-reveal-text
        >
          {profession}
        </p>
        <p
          className={styles.aboutInfoDetails__location}
          style={{ '--index': 2 } as React.CSSProperties}
          data-reveal-text
        >
          <span>{location.city}</span>,
          <span>{location.country}</span>
        </p>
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
                    width={26}
                    height={26}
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