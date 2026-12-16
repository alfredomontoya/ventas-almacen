import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';

const usePageMock = vi.fn<() => { props: PageProps }>();

vi.mock('@inertiajs/react', () => ({ usePage: () => usePageMock() }));

const { FlashToasts } = await import('./FlashToasts');

function pageWith(flash: PageProps['flash']): { props: PageProps } {
  return {
    props: { appName: 'Tajibo',
      auth: { user: null },
      flash,
      errors: {}
    }
  };
}

afterEach(cleanup);

describe('FlashToasts', () => {
  beforeEach(() => {
    usePageMock.mockReset();
  });

  it('mantiene la región de notificaciones presente sin mensajes', () => {
    usePageMock.mockReturnValue(pageWith({}));

    render(<FlashToasts />);

    expect(screen.getByRole('region', { name: 'Notificaciones' })).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('anuncia los errores como alertas y permite cerrarlos', () => {
    usePageMock.mockReturnValue(pageWith({ error: 'No se pudo guardar' }));

    render(<FlashToasts />);

    expect(screen.getByRole('alert').textContent).toContain('No se pudo guardar');

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar notificación' }));

    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('vuelve a mostrar el mismo mensaje en una respuesta nueva', () => {
    usePageMock.mockReturnValue(pageWith({ success: 'Guardado' }));
    const { rerender } = render(<FlashToasts />);

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar notificación' }));
    expect(screen.queryByRole('status')).toBeNull();

    usePageMock.mockReturnValue(pageWith({ success: 'Guardado' }));
    rerender(<FlashToasts />);

    expect(screen.getByRole('status').textContent).toContain('Guardado');
  });
});
