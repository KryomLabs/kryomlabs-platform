import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { ReactNode } from 'react';

export type ThemeName = 'dark' | 'light';

const STORAGE_KEY = 'kryomlabs-theme';

function readStoredTheme(fallback: ThemeName = 'dark'): ThemeName {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : fallback;
  } catch {
    return fallback;
  }
}

function persistTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable; theme still applies to the document */
  }
}

export function applyTheme(theme: ThemeName): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  defaultTheme = 'dark',
}: {
  children: ReactNode;
  defaultTheme?: ThemeName;
}): ReactNode {
  const [theme, setThemeState] = useState<ThemeName>(() =>
    readStoredTheme(defaultTheme),
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: ThemeName) => {
    setThemeState(next);
    persistTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  const [standalone, setStandalone] = useState<ThemeName>(() =>
    readStoredTheme(),
  );

  useEffect(() => {
    if (context === null) {
      applyTheme(standalone);
    }
  }, [context, standalone]);

  const setTheme = useCallback(
    (next: ThemeName) => {
      if (context) {
        context.setTheme(next);
        return;
      }
      setStandalone(next);
      persistTheme(next);
    },
    [context],
  );

  const toggleTheme = useCallback(() => {
    if (context) {
      context.toggleTheme();
      return;
    }
    const next: ThemeName = standalone === 'dark' ? 'light' : 'dark';
    setStandalone(next);
    persistTheme(next);
  }, [context, standalone]);

  if (context) {
    return context;
  }
  return { theme: standalone, setTheme, toggleTheme };
}
