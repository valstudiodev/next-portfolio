import Link from "next/link";
import styles from "./Logo.module.scss";

interface LogoProps {
  className?: string;
}

function Logo({
  className = ''
}: LogoProps) {

  const combinedClasses = [
    styles.logo,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Link
      className={combinedClasses}
      href='/'
    >
      Portfolio
    </Link>
  );
}

export default Logo;