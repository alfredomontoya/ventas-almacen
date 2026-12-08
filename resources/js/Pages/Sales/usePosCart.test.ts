import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { PosCombo, PosProduct } from './types';
import { usePosCart } from './usePosCart';

const product: PosProduct = {
  id: 1,
  name: 'Llanta',
  code: 'PROD-001',
  sku: 'LLA-001',
  barcode: null,
  brand: null,
  category: null,
  measure: null,
  price: '250.00',
  image_url: null,
  stocks: [
    { warehouse_id: 1, quantity: 6 },
    { warehouse_id: 2, quantity: 1 }
  ]
};

const combos: PosCombo[] = [];

function setup(warehouseId = 1) {
  const onWarehouseChange = vi.fn();

  return {
    onWarehouseChange,
    ...renderHook(() =>
      usePosCart({
        products: [product],
        combos,
        warehouseId,
        discount: '0',
        onWarehouseChange
      })
    )
  };
}

const item = { id: product.id, name: product.name, price: product.price };

describe('usePosCart', () => {
  it('agrega, actualiza y elimina líneas respetando el stock', () => {
    const { result } = setup();

    act(() => result.current.addItem('product', item));
    act(() => result.current.addItem('product', item));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.total).toBe(500);

    act(() => result.current.updateQuantity('product:1', 4));
    expect(result.current.items[0].quantity).toBe(4);

    act(() => result.current.updateDiscount('product:1', '50'));
    expect(result.current.total).toBe(950);

    act(() => result.current.removeItem('product:1'));
    expect(result.current.items).toHaveLength(0);
  });

  it('bloquea cantidades por encima del stock disponible', () => {
    const { result } = setup(2);

    act(() => result.current.addItem('product', item));
    act(() => result.current.addItem('product', item));

    expect(result.current.items[0].quantity).toBe(1);
    expect(result.current.clientError).toContain('No hay stock suficiente');

    act(() => result.current.updateQuantity('product:1', 2));
    expect(result.current.items[0].quantity).toBe(1);
  });

  it('no cambia de almacén si el carrito no tiene stock suficiente', () => {
    const { result, rerender, onWarehouseChange } = setup();

    act(() => result.current.addItem('product', item));
    act(() => result.current.addItem('product', item));
    rerender();

    act(() => result.current.changeWarehouse('2'));

    expect(onWarehouseChange).not.toHaveBeenCalled();
    expect(result.current.clientError).toContain('No hay stock suficiente');

    act(() => result.current.updateQuantity('product:1', 1));
    act(() => result.current.changeWarehouse('2'));

    expect(onWarehouseChange).toHaveBeenCalledWith('2');
    expect(result.current.clientError).toBeNull();
  });
});
