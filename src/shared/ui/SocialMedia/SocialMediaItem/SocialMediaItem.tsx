import { SocialMediaItemParams } from "../model/socialMedia.types";
import styles from "./SocialMediaItem.module.scss";

interface SocialMediaItemProps {
  item: SocialMediaItemParams;
  className?: string;
}

function SocialMediaItem({
  item,
  className = ''
}: SocialMediaItemProps) {

  const classes = [
    styles.socialMediaItem,
    className
  ]
    .filter(Boolean)
    .join('')

  return (
    <a
      className={classes}
      aria-label={item.label}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src={item.icon}
        alt=""
        aria-hidden='true'
        className={styles.socialMediaItem__icon}
      />
    </a>
  );
}

export default SocialMediaItem;

