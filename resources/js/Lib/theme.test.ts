import { beforeEach, describe, expect, it } from 'vitest';
import { applyTheme, initTheme } from './theme';

function metaContent(): string | null {
  return document.querySelector('meta[name="color-scheme"]')?.getAttribute('content') ?? null;
}

describe('tema', () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = '<meta name="color-scheme" content="light dark">';
    delete document.documentElement.dataset.theme;
  });

  it('aplica y persiste un tema explícito', () => {
    applyTheme('dark');

    expect(metaContent()).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('usa el tema guardado al iniciar y reacciona a otros tabuladores', () => {
    localStorage.setItem('theme', 'dark');
    initTheme();

    expect(document.documentElement.dataset.theme).toBe('dark');

    window.dispatchEvent(new StorageEvent('storage', { key: 'theme', newValue: 'light' }));

    expect(metaContent()).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('declara ambos esquemas cuando el tema es del sistema', () => {
    localStorage.setItem('theme', 'dark');

    applyTheme('system');

    expect(metaContent()).toBe('light dark');
    expect(localStorage.getItem('theme')).toBeNull();
  });
});
