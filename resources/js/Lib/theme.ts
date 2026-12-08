export type Theme = 'light' | 'dark' | 'system';

const DARK_QUERY = '(prefers-color-scheme: dark)';

export function getStoredTheme(): Theme {
  try {
    return (localStorage.getItem('theme') as Theme | null) ?? 'system';
  } catch {
    return 'system';
  }
}

export function systemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }

  return window.matchMedia(DARK_QUERY).matches;
}

export function subscribeToSystemTheme(listener: (isDark: boolean) => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }

  const query = window.matchMedia(DARK_QUERY);
  const onChange = (event: MediaQueryListEvent) => listener(event.matches);

  query.addEventListener('change', onChange);

  return () => query.removeEventListener('change', onChange);
}

export function applyTheme(theme: Theme): void {
  const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
  if (meta) meta.content = theme === 'system' ? 'light dark' : theme;
  document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'system') {
      localStorage.removeItem('theme');
    } else {
      localStorage.setItem('theme', theme);
    }
  } catch {
    // Almacenamiento no disponible: el tema sigue aplicándose en memoria.
  }
}

export function initTheme(): void {
  try {
    const stored = getStoredTheme();
    applyTheme(stored);
    window.addEventListener('storage', (e) => {
      if (e.key === 'theme') applyTheme((e.newValue as Theme | null) ?? 'system');
    });
  } catch {
    // Almacenamiento no disponible: el tema sigue aplicándose en memoria.
  }
}
