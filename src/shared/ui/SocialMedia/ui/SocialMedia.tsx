import { socialMediaConfig } from "../config/socialMedia.config";
import SocialMediaItem from "../SocialMediaItem/SocialMediaItem";
import styles from "./SocialMedia.module.scss";



function SocialMedia() {
  return (
    <ul className={styles.socialMedia}>
      {socialMediaConfig.map((item) => (
        <li
          key={item.id}
          className={styles.socialMedia__item}
        >
          <SocialMediaItem item={item} />
        </li>
      ))}
    </ul>
  );
}

export default SocialMedia;