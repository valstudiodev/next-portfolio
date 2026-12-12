import { useTranslations } from "next-intl";
import styles from "./MobileNavigation.module.scss";
import { NavigationItem } from "@/shared/config/navigation";
import Link from "next/link";
import { ThemeToggle } from "@/features/theme-toggle";
import { LanguageSwitcher } from "@/shared/ui/LanguageSwitcher";
import MainMenuActions from "@/widgets/MainMenu/ui/MainMenuActions";

interface MobileNavigationProps {
  items: NavigationItem[];
  id: string;
  isOpen: boolean;
  className?: string;
  onClose: () => void;
}

function MobileNavigation({
  items,
  id,
  isOpen,
  onClose,
  className = ''
}: MobileNavigationProps) {

  const t = useTranslations('Navigation')

  const combinedClasses = [
    styles.mobileNavigation,
    isOpen && styles['mobileNavigation--open'],
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav
      id={id}
      aria-label="Mobile navigation"
      className={combinedClasses}
    >
      <div className={styles.mobileNavigation__inner}>
        <ul className={styles.mobileNavigation__list}>
          {items.map((item, index) => {
            const number = String(index + 1).padStart(2, '0');

            return (
              <li
                className={styles.mobileNavigation__item}
                key={item.href}
              >
                <Link
                  className={styles.mobileNavigation__link}
                  href={item.href}
                  onClick={onClose}
                >
                  <span>{t(item.labelKey)}</span>

                  <span
                    className={styles.mobileNavigation__number}
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <MainMenuActions className={styles.mobileNavigation__actions} />
      </div>
    </nav>
  );
}

export default MobileNavigation;