import { LanguageSwitcher } from "@/shared/ui/LanguageSwitcher";
import styles from "./MainMenu.module.scss";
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
      <LanguageSwitcher />

      <ThemeToggle />
    </div>
  );
}

export default MainMenuActions;