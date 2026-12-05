
import { LanguageSwitcher } from "@/shared/ui/LanguageSwitcher";
import styles from "./DesktopNavigation.module.scss";

function DesktopLanguageSwitcher() {
  return (
    <div
      className={styles.desktopLangSwitcher}
      role="group"
      aria-label="Desktop Language switcher">
      <LanguageSwitcher
        className={styles.desktopLangSwitcher__btn}
      />
    </div>
  );
}

export default DesktopLanguageSwitcher;