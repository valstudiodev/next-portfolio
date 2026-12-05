import { NavigationItem } from "@/shared/config/navigation";
import styles from "./DesktopNavigation.module.scss";
import Link from "next/link";
import { useTranslations } from "next-intl";

interface DesktopNavigationProps {
  items: NavigationItem[];
  className?: string;
}

function DesktopNavigation({
  items,
  className = ''
}: DesktopNavigationProps) {

  const t = useTranslations('Navigation')

  const combinedClasses = [
    styles.desktopNavigation,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav
      aria-label='Main navigation'
      className={combinedClasses}>
      <ul className={styles.desktopNavigation__list}>
        {items.map((item, index) => {
          const number = String(index + 1).padStart(2, '0');

          return (
            <li
              className={styles.desktopNavigation__item}
              key={item.href}
            >
              <Link
                className={styles.desktopNavigation__link}
                href={item.href}
              >
                <span>{t(item.labelKey)}</span>

                <span
                  className={styles.desktopNavigation__number}
                  aria-hidden="true"
                >
                  {number}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default DesktopNavigation;