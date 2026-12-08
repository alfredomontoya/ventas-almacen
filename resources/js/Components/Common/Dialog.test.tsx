import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Dialog } from './Dialog';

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

function fakeRect(): DOMRect {
  return {
    x: 100,
    y: 100,
    top: 100,
    left: 100,
    right: 300,
    bottom: 300,
    width: 200,
    height: 200,
    toJSON: () => ({})
  } as DOMRect;
}

describe('Dialog', () => {
  it('genera un id único para el título de cada diálogo', () => {
    render(
      <>
        <Dialog open onClose={() => {}} title="Primero">
          <p>Contenido uno</p>
        </Dialog>
        <Dialog open onClose={() => {}} title="Segundo">
          <p>Contenido dos</p>
        </Dialog>
      </>
    );

    const dialogs = screen.getAllByRole('dialog');
    const labelledBy = dialogs.map((dialog) => dialog.getAttribute('aria-labelledby'));

    expect(new Set(labelledBy).size).toBe(2);
    labelledBy.forEach((id) => {
      expect(document.getElementById(id ?? '')).not.toBeNull();
    });
  });

  it('cierra al hacer clic fuera cuando se habilita', () => {
    render(
      <Dialog open onClose={() => {}} title="Confirmar" dismissOnBackdropClick>
        <p>Contenido</p>
      </Dialog>
    );

    const dialog = screen.getByRole('dialog') as HTMLDialogElement;
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(fakeRect());
    const closeSpy = vi.spyOn(dialog, 'close');

    fireEvent.pointerDown(dialog, { clientX: 10, clientY: 10 });
    fireEvent.pointerUp(dialog, { clientX: 10, clientY: 10 });

    expect(closeSpy).toHaveBeenCalled();
  });

  it('no cierra al hacer clic dentro del diálogo', () => {
    render(
      <Dialog open onClose={() => {}} title="Confirmar" dismissOnBackdropClick>
        <p>Contenido</p>
      </Dialog>
    );

    const dialog = screen.getByRole('dialog') as HTMLDialogElement;
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(fakeRect());
    const closeSpy = vi.spyOn(dialog, 'close');

    fireEvent.pointerDown(dialog, { clientX: 150, clientY: 150 });
    fireEvent.pointerUp(dialog, { clientX: 150, clientY: 150 });

    expect(closeSpy).not.toHaveBeenCalled();
  });
});
