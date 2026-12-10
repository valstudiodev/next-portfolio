
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';
import { useServerInsertedHTML } from 'next/navigation';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

type ThemeProviderProps = {
  children: React.ReactNode;
};

const THEME_STORAGE_KEY = 'theme';
const THEME_CHANGE_EVENT = 'theme-change';

const themeScript = `
(function () {
  try {
    var savedTheme = localStorage.getItem('${THEME_STORAGE_KEY}');

    var theme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : 'dark';

    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }
})();
`;

const ThemeContext = createContext<
  ThemeContextValue | undefined
>(undefined);

function isTheme(value: string | undefined): value is Theme {
  return value === 'light' || value === 'dark';
}

function getTheme(): Theme {
  const theme = document.documentElement.dataset.theme;

  return isTheme(theme) ? theme : 'dark';
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getSnapshot(): Theme {
  return getTheme();
}

function getServerSnapshot(): Theme {
  return 'dark';
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  window.localStorage.setItem(THEME_STORAGE_KEY, theme);

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  useServerInsertedHTML(() => (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{
        __html: themeScript,
      }}
    />
  ));

  useEffect(() => {
    console.log('ThemeProvider mounted');

    return () => {
      console.log('ThemeProvider unmounted');
    };
  }, []);

  const theme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme =
      getTheme() === 'dark' ? 'light' : 'dark';

    applyTheme(nextTheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useTheme must be used inside ThemeProvider',
    );
  }

  return context;
}

