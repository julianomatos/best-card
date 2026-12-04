export type ThemePreference = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'best-card.theme';

export function getThemePreference(): ThemePreference {
  try {
    const storedTheme = globalThis.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
      return storedTheme;
    }
  } catch (error) {
    console.error('Não foi possível carregar a preferência de tema.', error);
  }

  return 'system';
}

export function saveThemePreference(theme: ThemePreference): void {
  try {
    globalThis.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error('Não foi possível salvar a preferência de tema.', error);
  }
}

export function resetThemePreference(): void {
  try {
    globalThis.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.error('Não foi possível remover a preferência de tema.', error);
  }
}

export function prefersDarkTheme(): boolean {
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}
