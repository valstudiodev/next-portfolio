'use client';

import { useEffect } from 'react';

import { usePathname } from '@/i18n/navigation';

export function useScrollToTop(): void {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [pathname]);
}