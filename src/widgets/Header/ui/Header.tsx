import styles from './header.module.scss'
import MainMenu from '@/widgets/MainMenu/ui/MainMenu';

export function Header() {

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <MainMenu />
      </div>
    </header>
  );
}

