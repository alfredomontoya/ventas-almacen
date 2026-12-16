import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';

const usePageMock = vi.fn<() => { props: PageProps }>();
const putMock = vi.fn();

vi.mock('@inertiajs/react', () => ({
  usePage: () => usePageMock(),
  router: { put: (...args: unknown[]) => putMock(...args) }
}));
const { ThemeToggle } = await import('./ThemeToggle');

function guest(): { props: PageProps } {
  return { props: { appName: 'Tajibo', auth: { user: null }, flash: {}, errors: {} } };
}

function mockSystemTheme(isDark: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn((query: string) => ({
      matches: isDark,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn()
    }))
  });
}

afterEach(cleanup);

describe('ThemeToggle', () => {
  beforeEach(() => {
    usePageMock.mockReset();
    usePageMock.mockReturnValue(guest());
    putMock.mockReset();
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    mockSystemTheme(false);
  });

  it('ofrece claro, oscuro y automático con estado accesible', () => {
    render(<ThemeToggle persist={false} />);

    expect(screen.getByRole('radiogroup', { name: 'Tema de apariencia' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'Automático' }).getAttribute('aria-checked')).toBe('true');
  });

  it('cambia a oscuro y persiste la preferencia en local storage', () => {
    render(<ThemeToggle persist={false} />);

    fireEvent.click(screen.getByRole('radio', { name: 'Oscuro' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('radio', { name: 'Oscuro' }).getAttribute('aria-checked')).toBe('true');
  });

  it('permite fijar claro cuando el sistema está en oscuro', () => {
    mockSystemTheme(true);
    render(<ThemeToggle persist={false} />);

    fireEvent.click(screen.getByRole('radio', { name: 'Claro' }));

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getByRole('radio', { name: 'Claro' }).getAttribute('aria-checked')).toBe('true');
  });
});
