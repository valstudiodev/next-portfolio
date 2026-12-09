'use client';

import { useTheme as useThemeContext } from './theme-context';

export type { Theme } from './theme-context';

function useTheme() {
  return useThemeContext();
}

export default useTheme;