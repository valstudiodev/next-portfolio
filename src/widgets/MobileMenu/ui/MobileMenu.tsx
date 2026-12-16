import { useTranslations } from "next-intl";
import { NavigationItem } from "@/shared/config/navigation";
import Link from "next/link";
import MainMenuActions from "@/widgets/MainMenu/ui/MainMenuActions";
import './mobileMenu.scss';

interface MobileNavigationProps {
  items: NavigationItem[];
  id: string;
  isOpen: boolean;
  className?: string;
  onClose: () => void;
  staggerDelay?: number;
  animationDuration?: number;
  animationStartDelay?: number;
}

function MobileMenu({
  items,
  id,
  isOpen,
  onClose,
  staggerDelay = 100,
  animationDuration = 500,
  animationStartDelay = 200,
  className = ''
}: MobileNavigationProps) {

  const mobileMenu = 'mobile-menu'

  const t = useTranslations('Navigation')

  const combinedClasses = [
    mobileMenu,
    isOpen && `${mobileMenu}--open`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <nav
      id={id}
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      className={combinedClasses}
    >
      <div className={`${mobileMenu}__inner`}>
        <ul className={`${mobileMenu}__list`}>
          {items.map((item, index) => {
            const number = String(index + 1).padStart(2, '0');

            return (
              <li
                className={`${mobileMenu}__item`}
                key={item.href}
                style={{
                  '--item-index': index,
                  '--stagger-delay': `${staggerDelay}ms`,
                  '--animation-duration': `${animationDuration}ms`,
                  '--animation-delay': `${animationStartDelay}ms`
                } as React.CSSProperties}
              >
                <Link
                  className={`${mobileMenu}__link`}
                  href={item.href}
                  onClick={onClose}
                  tabIndex={isOpen ? 0 : -1}
                >
                  <span>{t(item.labelKey)}</span>

                  <span
                    className={`${mobileMenu}__number`}
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {/* <MainMenuActions className={`${mobileMenu}__actions`} /> */}
      </div>
    </nav>
  );
}

export default MobileMenu;