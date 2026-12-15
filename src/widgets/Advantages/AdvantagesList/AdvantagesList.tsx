'use client'

import AdvantageItem from "../AdvantagesItem/AdvantageItem";
import { useActiveAdvantage } from "../lib/useActiveAdvantage";
import { advantagesData } from "../model/advantages.data";
import { ProgressTrack } from "../ProgressTrack/ProgressTrack";
import styles from "./AdvantagesList.module.scss";

interface AdvantagesListProps {
  className?: string;
}

function AdvantagesList({
  className = ''
}: AdvantagesListProps) {

  const { activeId, listRef, visibleIds } = useActiveAdvantage();


  const classes = [
    styles.advantagesList,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <ul
      ref={listRef}
      className={classes}>
      {advantagesData.map((item) => (
        <li
          key={item.id}
          className={styles.advantagesList__item}
        >
          <AdvantageItem
            isVisible={visibleIds.has(item.id)}
            isActive={activeId === item.id}
            item={item}
          />
        </li>
      ))}
    </ul>
  );
}

export default AdvantagesList;