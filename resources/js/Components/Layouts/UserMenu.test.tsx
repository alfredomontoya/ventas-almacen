import { createElement, type ReactNode } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';

const usePageMock = vi.fn<() => { props: PageProps }>();
const hidePopoverMock = vi.fn();

vi.mock('@inertiajs/react', () => ({
  usePage: () => usePageMock(),
  Link: (props: {
    href: string | { url: string };
    className?: string;
    role?: string;
    children?: ReactNode;
    onClick?: () => void;
  }) => {
    const { href, onClick, ...rest } = props;

    return createElement('a', {
      ...rest,
      href: typeof href === 'string' ? href : href.url,
      onClick: (event: { preventDefault: () => void }) => {
        event.preventDefault();
        onClick?.();
      }
    });
  }
}));

const { UserMenu } = await import('./UserMenu');

function authenticated(): { props: PageProps } {
  return {
    props: { appName: 'Tajibo',
      auth: {
        user: {
          id: 1,
          name: 'Ana María López',
          username: 'alopez',
          email: 'ana@example.test',
          theme: 'system',
          roles: ['Superadministrador'],
          permissions: []
        }
      },
      flash: {},
      errors: {}
    }
  };
}

function openMenu(menu: HTMLElement, makeFocusable = false) {
  const event = new Event('toggle');
  Object.defineProperty(event, 'newState', { value: 'open' });
  act(() => {
    menu.dispatchEvent(event);
  });

  if (makeFocusable) {
    // jsdom hides closed popovers; drop the attribute so focus can move inside.
    menu.removeAttribute('popover');
  }
}

afterEach(cleanup);

describe('UserMenu', () => {
  beforeEach(() => {
    usePageMock.mockReset();
    usePageMock.mockReturnValue(authenticated());
    hidePopoverMock.mockReset();
    Object.defineProperty(HTMLElement.prototype, 'hidePopover', {
      configurable: true,
      value: hidePopoverMock
    });
  });

  it('vincula el disparador con el popover y muestra los datos del usuario', () => {
    render(<UserMenu />);

    const trigger = screen.getByRole('button', { name: 'Menú de Ana María López' });
    const menu = screen.getByRole('menu', { hidden: true });

    expect(trigger.getAttribute('popovertarget')).toBe(menu.id);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent).toContain('AM');

    openMenu(menu);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('ana@example.test')).toBeTruthy();
    expect(screen.getByText('Superadministrador')).toBeTruthy();
    expect(screen.getByRole('menuitem', { name: /Mi perfil/, hidden: true }).getAttribute('href')).toBe('/profile');
    expect(screen.getByRole('menuitem', { name: /Actualizar contrase/, hidden: true }).getAttribute('href')).toBe(
      '/profile#password'
    );
  });

  it('navega con las flechas y cierra con Escape devolviendo el foco', () => {
    render(<UserMenu />);

    const trigger = screen.getByRole('button', { name: 'Menú de Ana María López' });
    const menu = screen.getByRole('menu', { hidden: true });

    openMenu(menu, true);

    const items = screen.getAllByRole('menuitem', { hidden: true });

    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(items[0]);

    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(items[1]);

    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(items[0]);

    fireEvent.keyDown(menu, { key: 'Escape' });

    expect(hidePopoverMock).toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
  });

  it('cierra el popover al activar un elemento del menú', () => {
    render(<UserMenu />);

    openMenu(screen.getByRole('menu', { hidden: true }));

    fireEvent.click(screen.getByRole('menuitem', { name: /Mi perfil/, hidden: true }));

    expect(hidePopoverMock).toHaveBeenCalled();
  });
});
