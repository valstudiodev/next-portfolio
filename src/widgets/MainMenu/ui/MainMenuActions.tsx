import styles from "./MainMenu.module.scss";
import DesktopLanguageSwitcher from "../DesktopNavigation/DesktopLanguageSwitcher";
import { ThemeToggle } from "@/features/theme-toggle";

interface MainMenuActionsProps {
  className?: string;
}

function MainMenuActions({
  className = ''
}: MainMenuActionsProps) {

  const classes = [
    styles.mainMenuActions,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <DesktopLanguageSwitcher />

      <ThemeToggle />
    </div>
  );
}

export default MainMenuActions;