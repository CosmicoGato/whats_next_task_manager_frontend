import { createContext } from 'react';

export type Theme = 'light' | 'dark';

export type ThemeContextValue = {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
};

export const THEME_STORAGE_KEY = 'THEME';

export const ThemeContext = createContext<ThemeContextValue | null>(null);
