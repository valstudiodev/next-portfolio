import styles from "./Logo.module.scss";

function Logo() {
  return (
    <div className={styles.logo} aria-hidden="true">
      <span className={styles['logo__bracket-left']}></span>
      <span className={styles['logo__letter-v']}></span>
      <span className={styles['logo__slash']}></span>
      <span className={styles['logo__letter-t']}></span>
      <span className={styles['logo__bracket-right']}></span>
    </div>
  );
}

export default Logo;