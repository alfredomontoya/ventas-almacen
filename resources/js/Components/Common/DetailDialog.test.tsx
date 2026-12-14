import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { DetailDialog } from './DetailDialog';

afterEach(cleanup);

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

describe('DetailDialog', () => {
  it('muestra cada campo con su etiqueta y valor', () => {
    render(
      <DetailDialog
        open
        onClose={() => {}}
        title="Detalle de producto"
        fields={[
          { label: 'SKU', value: 'LL-19565' },
          { label: 'Precio', value: 'Bs 350.00' }
        ]}
      />
    );

    expect(screen.getByRole('dialog', { name: 'Detalle de producto' })).toBeTruthy();
    expect(screen.getByText('SKU')).toBeTruthy();
    expect(screen.getByText('LL-19565')).toBeTruthy();
    expect(screen.getByText('Bs 350.00')).toBeTruthy();
  });

  it('muestra un guion para los valores vacíos', () => {
    render(
      <DetailDialog open onClose={() => {}} title="Detalle de cliente" fields={[{ label: 'Teléfono', value: null }]} />
    );

    expect(screen.getByText('—')).toBeTruthy();
  });
});
