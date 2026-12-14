import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EditAction, RowActions, ToggleAction, ViewAction } from './RowActions';

afterEach(cleanup);

describe('RowActions', () => {
  it('usa nombres accesibles que identifican el registro', () => {
    render(
      <RowActions>
        <ViewAction subject="Llanta 195/65 R15" onClick={() => {}} />
        <EditAction subject="Llanta 195/65 R15" onClick={() => {}} />
        <ToggleAction subject="Llanta 195/65 R15" active onClick={() => {}} />
      </RowActions>
    );

    expect(screen.getByRole('button', { name: 'Ver: Llanta 195/65 R15' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Editar: Llanta 195/65 R15' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Desactivar: Llanta 195/65 R15' })).toBeTruthy();
  });

  it('muestra Activar cuando el registro está inactivo y ejecuta la acción', () => {
    const onClick = vi.fn();
    render(<ToggleAction subject="Cliente" active={false} onClick={onClick} />);

    const button = screen.getByRole('button', { name: 'Activar: Cliente' });
    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('oculta las etiquetas en pantallas pequeñas sobre los iconos decorativos', () => {
    const { container } = render(<ViewAction subject="Producto" onClick={() => {}} />);

    expect(container.querySelector('.hidden.lg\\:inline')).not.toBeNull();
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
  });
});
