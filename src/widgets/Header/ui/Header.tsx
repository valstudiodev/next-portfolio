'use client'

import { useEffect, useState } from 'react';
import styles from './header.module.scss'
import MainMenu from '@/widgets/MainMenu/ui/MainMenu';
import ProgressBar from '@/shared/animations/ProgressBar/ProgressBar';

interface HeaderProps {
  className?: string;
}

export function Header({
  className = ''
}: HeaderProps) {

  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScrolled = (): void => {
      setIsScrolled(window.scrollY > 0)
    }

    handleScrolled()

    window.addEventListener('scroll', handleScrolled, {
      passive: true
    })

    return (): void => {
      window.removeEventListener('scroll', handleScrolled)
    }
  }, []);

  const classes = [
    styles.header,
    isScrolled && styles['header--scrolled'],
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      <div className={styles.header__container}>
        <MainMenu />
        <ProgressBar />
      </div>
    </header>
  );
}

