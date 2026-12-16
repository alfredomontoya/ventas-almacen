import { createElement, type ReactNode } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';
import { SidebarContent } from './Sidebar';

const usePageMock = vi.fn<() => { url: string; props: PageProps }>();

vi.mock('@inertiajs/react', () => ({
  usePage: () => usePageMock(),
  router: { post: vi.fn() },
  Link: (props: {
    href: string | { url: string };
    children?: ReactNode;
    className?: string;
    title?: string;
    'aria-current'?: string;
    onClick?: () => void;
    prefetch?: unknown;
    cacheFor?: unknown;
  }) => {
    const { href, onClick, prefetch, cacheFor, ...rest } = props;
    void prefetch;
    void cacheFor;

    return createElement(
      'a',
      {
        ...rest,
        href: typeof href === 'string' ? href : href.url,
        onClick: (event: { preventDefault: () => void }) => {
          event.preventDefault();
          onClick?.();
        }
      },
      props.children
    );
  }
}));

function pageWith(url: string): { url: string; props: PageProps } {
  return {
    url,
    props: { appName: 'Tajibo',
      auth: {
        user: {
          id: 1,
          name: 'Ana',
          username: 'ana',
          email: 'ana@example.com',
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

afterEach(() => {
  cleanup();
  usePageMock.mockReset();
});

describe('SidebarContent', () => {
  it.each(['/sales/pos', '/sales', '/sales/2', '/sales/2/receipt'])('marca solo Ventas en %s', (url) => {
    usePageMock.mockReturnValue(pageWith(url));
    render(<SidebarContent />);

    const current = document.querySelectorAll('[aria-current="page"]');

    expect(current).toHaveLength(1);
    expect(current[0]?.textContent).toContain('Ventas');
    expect(screen.queryByText('Nueva venta')).toBeNull();
  });
});
