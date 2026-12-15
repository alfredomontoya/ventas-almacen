import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { queryParams, type RouteQueryOptions } from '@/wayfinder';
import { CatalogFilters } from './CatalogFilters';

const { visit } = vi.hoisted(() => ({ visit: vi.fn() }));

vi.mock('@inertiajs/react', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;

  return {
    ...actual,
    router: { ...(actual.router as Record<string, unknown>), visit }
  };
});

const indexRoute = (options?: RouteQueryOptions) => ({
  url: `/products${queryParams(options)}`,
  method: 'get' as const
});

describe('CatalogFilters', () => {
  beforeEach(() => {
    visit.mockReset();
    window.history.replaceState({}, '', '/products');
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('aplica la búsqueda mientras se escribe', () => {
    render(<CatalogFilters filters={{ q: '', active: null }} indexRoute={indexRoute} />);

    fireEvent.change(screen.getByLabelText('Buscar'), { target: { value: 'llanta' } });

    expect(visit).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);

    expect(visit).toHaveBeenCalledTimes(1);
    expect(visit.mock.calls[0][0]).toContain('q=llanta');
  });

  it('aplica el estado al seleccionarlo sin esperar al botón', () => {
    render(<CatalogFilters filters={{ q: '', active: null }} indexRoute={indexRoute} />);

    fireEvent.change(screen.getByLabelText('Estado'), { target: { value: '1' } });

    expect(visit).toHaveBeenCalledTimes(1);
    expect(visit.mock.calls[0][0]).toContain('active=1');
  });

  it('aplica la categoría al seleccionarla', () => {
    render(
      <CatalogFilters
        filters={{ q: '', active: null, category_id: null }}
        indexRoute={indexRoute}
        categories={[{ id: 3, name: 'Llantas' }]}
      />
    );

    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: '3' } });

    expect(visit).toHaveBeenCalledTimes(1);
    expect(visit.mock.calls[0][0]).toContain('category_id=3');
  });
});
