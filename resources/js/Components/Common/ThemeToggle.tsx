import { router, usePage } from '@inertiajs/react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { applyTheme, getStoredTheme, subscribeToSystemTheme, systemPrefersDark, type Theme } from '@/Lib/theme';
import preferencesRoutes from '@/routes/settings/preferences';
import type { PageProps } from '@/Types/app';

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Oscuro', icon: Moon },
  { value: 'system', label: 'Automático', icon: Monitor }
];

type Props = { persist?: boolean; compact?: boolean };

export function ThemeToggle({ persist = true, compact = false }: Props) {
  const { auth, preferences } = usePage<PageProps>().props;
  const userTheme = auth.user?.theme;
  const [theme, setTheme] = useState<Theme>(() => userTheme ?? getStoredTheme());
  const [systemIsDark, setSystemIsDark] = useState(systemPrefersDark);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    return subscribeToSystemTheme(setSystemIsDark);
  }, []);

  const select = (value: Theme) => {
    setTheme(value);
    applyTheme(value);
    try {
      localStorage.setItem('theme', value);
    } catch {
      // no-op
    }
    if (persist) {
      router.put(
        preferencesRoutes.update().url,
        { theme: value, table_density: preferences?.table_density ?? 'comfortable' },
        { preserveScroll: true, preserveState: true }
      );
    }
  };

  const resolvedDark = theme === 'dark' || (theme === 'system' && systemIsDark);

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-1"
      role="radiogroup"
      aria-label="Tema de apariencia"
    >
      {options.map(({ value, label, icon: Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => select(value)}
            className={[
              'inline-flex items-center justify-center rounded-md transition-colors duration-150',
              compact ? 'h-8 w-8' : 'h-8 gap-1.5 px-2.5 text-xs font-medium',
              active
                ? 'bg-[var(--primary)] text-[var(--primary-contrast)] shadow-[var(--shadow-sm)]'
                : 'text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]'
            ].join(' ')}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {!compact && <span className="hidden sm:inline">{label}</span>}
          </button>
        );
      })}
      <span className="sr-only" aria-live="polite">
        {theme === 'system'
          ? `Automático (${resolvedDark ? 'oscuro' : 'claro'})`
          : theme === 'dark'
            ? 'Oscuro'
            : 'Claro'}
      </span>
    </div>
  );
}
