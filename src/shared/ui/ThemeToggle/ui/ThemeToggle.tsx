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

  return (
    <button
      type="button"
      className={classes}
      aria-label="theme-toggle"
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