'use client';

import { useLocale } from 'next-intl';
import { Globe } from "lucide-react";
import { usePathname, useRouter } from '@/i18n/navigation';
import "./languageSwitcher.scss";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({
  className = ''
}: LanguageSwitcherProps) {
  const languageSwitcher = 'language-switcher'

  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = currentLocale === 'en' ? 'uk' : 'en'

  const classes = [
    languageSwitcher,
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
      <span
        aria-hidden='true'
        className={`${languageSwitcher}__icon`}>
        <Globe size={18} />
      </span>
      <span
        className={`${languageSwitcher}__value`}
      >
        {nextLocale.toUpperCase()}
      </span>
    </button>
  );
}