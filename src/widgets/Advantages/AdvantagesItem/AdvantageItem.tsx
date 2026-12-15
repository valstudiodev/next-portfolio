import { useTranslations } from "next-intl";
import { Advantage } from "../model/advantages.types";
import styles from "./AdvantageItem.module.scss";

interface AdvantagesItemProps {
  item: Advantage;
  isActive: boolean;
  isVisible: boolean;
  className?: string;
}

function AdvantageItem({
  item,
  isActive,
  isVisible,
  className = ''
}: AdvantagesItemProps) {

  const t = useTranslations('Advantages')

  const classes = [
    styles.advantageItem,
    isVisible && styles['advantageItem--visible'],
    isActive && styles['advantageItem--active'],
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      data-advantage-item
      data-advantage-id={item.id}
      data-active={isActive}
      className={classes}>
      <span className={styles.advantageItem__number}>
        {String(item.id).padStart(2, '0')}
      </span>

      <div className={styles.advantageItem__content}>
        <h3 className={styles.advantageItem__title}>{t(item.title)}</h3>
        <p className={styles.advantageItem__description}>{t(item.description)}</p>
      </div>
    </article>
  );
}

export default AdvantageItem;