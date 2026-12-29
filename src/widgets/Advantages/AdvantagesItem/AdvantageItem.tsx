import { useTranslations } from "next-intl";
import { Advantage } from "../model/advantages.types";
import './advantageItem.scss';

interface AdvantagesItemProps {
  item: Advantage;
  className?: string;
}

function AdvantageItem({
  item,
  className = ''
}: AdvantagesItemProps) {
  const advantageItem = 'advantage-item'

  const t = useTranslations('Advantages')


  return (
    <article
      data-advantage-item
      data-advantage-id={item.id}
      className={`${advantageItem} ${className}`}>
      <span className={`${advantageItem}__number`}>
        {String(item.id).padStart(2, '0')}
      </span>

      <div className={`${advantageItem}__content`}>
        <h3 className={`${advantageItem}__title`}>{t(item.title)}</h3>
        <p className={`${advantageItem}__description`}>{t(item.description)}</p>
      </div>
    </article>
  );
}

export default AdvantageItem;