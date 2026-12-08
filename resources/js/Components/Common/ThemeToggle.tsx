import { router, usePage } from '@inertiajs/react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { applyTheme, getStoredTheme, subscribeToSystemTheme, systemPrefersDark, type Theme } from '@/Lib/theme';
import profile from '@/routes/profile';
import type { PageProps } from '@/Types/app';

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Oscuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor }
];

type Props = {
  persist?: boolean;
  compact?: boolean;
  variant?: 'group' | 'switch';
};

function Switch({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Tema oscuro"
      title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      onClick={onToggle}
      className="relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border border-[var(--border)] bg-[var(--panel-alt)] px-1 transition-colors"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5 text-[var(--muted)]"
      >
        <Sun className="h-3.5 w-3.5" />
        <Moon className="h-3.5 w-3.5" />
      </span>
      <span
        aria-hidden="true"
        className={`relative grid h-6 w-6 place-items-center rounded-full bg-[var(--primary)] text-[var(--primary-contrast)] transition-transform motion-reduce:transition-none ${
          isDark ? 'translate-x-[1.375rem]' : 'translate-x-0'
        }`}
      >
        {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

export function ThemeToggle({ persist = true, compact = false, variant = 'group' }: Props) {
  const { auth } = usePage<PageProps>().props;
  const savedTheme = auth.user?.theme;
  const [theme, setTheme] = useState<Theme>(() => savedTheme ?? getStoredTheme());
  const [isDarkSystem, setIsDarkSystem] = useState(systemPrefersDark);

  useEffect(() => subscribeToSystemTheme(setIsDarkSystem), []);

  const isDark = theme === 'system' ? isDarkSystem : theme === 'dark';

  const changeTheme = (next: Theme) => {
    applyTheme(next);
    setTheme(next);

    if (persist) {
      router.put(profile.theme().url, { theme: next }, { preserveScroll: true, preserveState: true });
    }
  };

  const toggle = () => {
    const systemTheme: Theme = isDarkSystem ? 'dark' : 'light';
    const next: Theme = isDark ? 'light' : 'dark';

    // Selecting the scheme the system already uses restores "Sistema".
    changeTheme(next === systemTheme ? 'system' : next);
  };

  if (variant === 'switch') {
    return <Switch isDark={isDark} onToggle={toggle} />;
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Tema">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          className={`rounded-md border px-2 py-1 text-xs ${
            theme === value
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-contrast)]'
              : 'border-[var(--border)] hover:bg-[var(--hover)]'
          }`}
          aria-pressed={theme === value}
          aria-label={compact ? `Tema ${label}` : undefined}
          title={compact ? label : undefined}
          onClick={() => changeTheme(value)}
        >
          <Icon className="inline h-4 w-4" aria-hidden="true" />
          {compact ? null : <span className="ml-1">{label}</span>}
        </button>
      ))}
    </div>
  );
}
