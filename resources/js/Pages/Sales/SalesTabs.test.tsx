import { createElement, type ReactNode } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';
import { SalesTabs } from './SalesTabs';

const usePageMock = vi.fn<() => { url: string; props: PageProps }>();

vi.mock('@inertiajs/react', () => ({
  usePage: () => usePageMock(),
  Link: (props: {
    href: string | { url: string };
    children?: ReactNode;
    className?: string;
    'aria-current'?: string;
    onClick?: () => void;
  }) => {
    const { href, onClick, ...rest } = props;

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
          roles: [],
          permissions: ['sales.create', 'sales.view']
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

describe('SalesTabs', () => {
  it.each([
    ['Nueva venta', '/sales/pos'],
    ['Historial', '/sales'],
    ['Historial', '/sales/2'],
    ['Historial', '/sales/2/receipt']
  ])('marca solo "%s" en %s', (expected, url) => {
    usePageMock.mockReturnValue(pageWith(url));
    render(<SalesTabs />);

    const current = document.querySelectorAll('[aria-current="page"]');

    expect(current).toHaveLength(1);
    expect(current[0]?.textContent).toContain(expected);
  });
});
