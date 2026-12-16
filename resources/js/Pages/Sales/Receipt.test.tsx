import { createElement, type ReactNode } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';
import SaleReceipt from './Receipt';
import type { SaleDetailRecord, SaleReceiptCompany } from './types';

const usePageMock = vi.fn<() => { props: PageProps }>();

vi.mock('@inertiajs/react', () => ({
  usePage: () => usePageMock(),
  Head: () => null,
  Link: (props: {
    href: string | { url: string };
    children?: ReactNode;
    className?: string;
    prefetch?: unknown;
    onClick?: () => void;
  }) => {
    const { href, prefetch, onClick, ...rest } = props;
    void prefetch;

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

const sale: SaleDetailRecord = {
  id: 2,
  number: 'VTA-2',
  customer_name: 'Cliente',
  warehouse_name: 'Almacén',
  sale_date: '2026-12-15',
  total: '100.00',
  status: 'confirmed',
  payment_type: 'cash',
  payment_status: 'paid',
  details_count: 1,
  user_name: 'Ana',
  customer_id: null,
  warehouse_id: 1,
  subtotal: '100.00',
  discount: '0.00',
  amount_tendered: '100.00',
  change_due: '0.00',
  notes: null,
  confirmed_at: null,
  cancelled_at: null,
  details: [
    {
      id: 1,
      item_type: 'product',
      item_id: 1,
      name: 'Producto',
      sku: null,
      quantity: 1,
      unit_price: '100.00',
      discount: '0.00',
      subtotal: '100.00'
    }
  ],
  payments: [
    {
      id: 1,
      method: 'cash',
      amount: '100.00',
      reference: null,
      status: 'confirmed',
      paid_at: null
    }
  ],
  credit: null
};

const company: SaleReceiptCompany = {
  name: 'Ventas Almacén',
  nit: null,
  address: null,
  phone: null,
  footer: null
};

function pageWith(permissions: string[]): { props: PageProps } {
  return {
    props: { appName: 'Tajibo',
      auth: {
        user: {
          id: 1,
          name: 'Ana',
          username: 'ana',
          email: 'ana@example.com',
          theme: 'system',
          roles: [],
          permissions
        }
      },
      flash: {},
      errors: {}
    }
  };
}

beforeEach(() => {
  vi.spyOn(window, 'print').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  usePageMock.mockReset();
  vi.restoreAllMocks();
});

describe('SaleReceipt', () => {
  it('muestra Nueva venta como primera acción cuando el usuario puede crear ventas', () => {
    usePageMock.mockReturnValue(pageWith(['sales.view', 'sales.create']));
    render(<SaleReceipt sale={sale} company={company} />);

    const links = screen.getAllByRole('link');

    expect(links[0]?.textContent).toContain('Nueva venta');
    expect(links[0]?.getAttribute('href')).toBe('/sales/pos');
    expect(screen.queryByText('Volver a la venta')).toBeNull();
  });

  it('oculta Nueva venta cuando el usuario no puede crear ventas', () => {
    usePageMock.mockReturnValue(pageWith(['sales.view']));
    render(<SaleReceipt sale={sale} company={company} />);

    const links = screen.getAllByRole('link');

    expect(screen.queryByText('Nueva venta')).toBeNull();
    expect(links[0]?.textContent).toContain('Ver venta');
    expect(links[0]?.getAttribute('href')).toBe('/sales/2');
  });

  it('mantiene la acción de imprimir', () => {
    usePageMock.mockReturnValue(pageWith(['sales.view', 'sales.create']));
    render(<SaleReceipt sale={sale} company={company} />);

    fireEvent.click(screen.getByRole('button', { name: 'Imprimir' }));

    expect(window.print).toHaveBeenCalled();
  });
});
