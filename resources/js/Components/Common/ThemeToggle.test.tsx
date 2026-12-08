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
  return { props: { auth: { user: null }, flash: {}, errors: {} } };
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

describe('ThemeToggle switch', () => {
  beforeEach(() => {
    usePageMock.mockReset();
    usePageMock.mockReturnValue(guest());
    putMock.mockReset();
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    mockSystemTheme(false);
  });

  it('arranca en el tema del sistema y muestra el estado resuelto', () => {
    render(<ThemeToggle persist={false} variant="switch" />);

    expect(screen.getByRole('switch').getAttribute('aria-checked')).toBe('false');
  });

  it('alterna a oscuro y vuelve a sistema al coincidir con la preferencia del SO', () => {
    render(<ThemeToggle persist={false} variant="switch" />);
    const toggle = screen.getByRole('switch');

    fireEvent.click(toggle);

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(toggle.getAttribute('aria-checked')).toBe('true');

    fireEvent.click(toggle);

    expect(document.documentElement.dataset.theme).toBe('system');
    expect(localStorage.getItem('theme')).toBeNull();
    expect(toggle.getAttribute('aria-checked')).toBe('false');
  });

  it('permite fijar claro cuando el sistema está en oscuro', () => {
    mockSystemTheme(true);

    render(<ThemeToggle persist={false} variant="switch" />);
    const toggle = screen.getByRole('switch');

    expect(toggle.getAttribute('aria-checked')).toBe('true');

    fireEvent.click(toggle);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(toggle.getAttribute('aria-checked')).toBe('false');
  });
});
