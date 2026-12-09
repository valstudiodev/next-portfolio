import useTheme from "../model/useTheme";
import styles from "./ThemeToggle.module.scss";
import { SunMoon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
}

function ThemeToggle({
  className = ''
}: ThemeToggleProps) {

  const classes = [
    styles.themeToggle,
    className
  ]
    .filter(Boolean)
    .join(' ')

  const {
    theme,
    toggleTheme
  } = useTheme()

  const isLightTheme = theme === 'light'

  return (
    <button
      type="button"
      className={classes}
      aria-label={isLightTheme ? 'turn on dark theme' : 'turn on light theme'}
      aria-pressed={isLightTheme}
      onClick={toggleTheme}
    >
      <span
        aria-hidden='true'
      >
        <SunMoon size={18} />
      </span>
    </button>
  );
}

export default ThemeToggle;