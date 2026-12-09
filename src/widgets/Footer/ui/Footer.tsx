import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { navigationItems } from '@/shared/config/navigation';
import { Container } from '@/shared/ui/Container';

import styles from './Footer.module.scss';

export function Footer(): React.JSX.Element {
  const t = useTranslations('Navigation');
  const footerT = useTranslations('Footer');

  return (
    <footer className={styles.footer}>
      <Container className={styles.footer__container}>
        <div className={styles.footer__brand}>
          <Link href="/" className={styles.footer__logo}>
            Valentyn <span>Tkachenko</span>
          </Link>

          <p className={styles.footer__copyright}>
            {footerT('copyright')}
          </p>
        </div>

        <nav
          className={styles.footer__nav}
          aria-label={footerT('navigationLabel')}
        >
          <ul className={styles.footer__list}>
            {navigationItems.map((item) => (
              <li className={styles.footer__item} key={item.href}>
                <a className={styles.footer__link} href={item.href}>
                  {t(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}