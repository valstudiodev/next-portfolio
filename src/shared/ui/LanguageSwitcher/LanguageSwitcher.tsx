'use client';

import { useLocale } from 'next-intl';

import { usePathname, useRouter } from '@/i18n/navigation';
import "./languageSwitcher.scss";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({
  className = ''
}: LanguageSwitcherProps) {

  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = currentLocale === 'en' ? 'uk' : 'en'

  const classes = [
    'language-switcher',
    className
  ]
    .filter(Boolean)
    .join(' ')

  function changeLocale(): void {
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <button
      type="button"
      onClick={changeLocale}
      aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
      className={classes}
    >
      {nextLocale.toUpperCase()}
    </button>
  );
}