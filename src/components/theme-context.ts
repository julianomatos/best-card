import { createContext, useContext } from 'react';
import type { ThemePreference } from '@/lib/theme';

export type ThemeContextValue = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useThemePreference(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useThemePreference deve ser usado dentro de ThemeProvider.');
  return context;
}
