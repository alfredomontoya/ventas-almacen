import { describe, expect, it } from 'vitest';
import {
  buildPayments,
  cartSubtotal,
  cartTotal,
  comboStock,
  defaultWarehouse,
  itemStockLimit,
  lineSubtotal,
  productStock,
  qrPortion,
  stockShortage,
  tenderedAmount,
  toNumber,
  validatePosSale
} from './posUtils';
import type { PosCombo, PosItem, PosProduct, PosWarehouse } from './types';

const product: PosProduct = {
  id: 1,
  name: 'Llanta 195/65 R15',
  code: 'PROD-001',
  sku: 'LLA-001',
  barcode: null,
  brand: 'Marca',
  category: 'Llantas',
  measure: '195/65 R15',
  price: '250.00',
  image_url: null,
  stocks: [
    { warehouse_id: 1, quantity: 6 },
    { warehouse_id: 2, quantity: 1 }
  ]
};

const combo: PosCombo = {
  id: 2,
  name: 'Combo mantenimiento',
  price: '600.00',
  components: [
    { product_id: 1, quantity: 2 },
    { product_id: 3, quantity: 1 }
  ]
};

const secondProduct: PosProduct = {
  ...product,
  id: 3,
  name: 'Aceite',
  stocks: [{ warehouse_id: 1, quantity: 3 }]
};

const items: PosItem[] = [
  {
    key: 'product:1',
    item_type: 'product',
    item_id: 1,
    name: product.name,
    price: product.price,
    quantity: 2,
    discount: '0'
  },
  {
    key: 'product:3',
    item_type: 'product',
    item_id: 3,
    name: 'Aceite',
    price: '100.00',
    quantity: 1,
    discount: '0'
  }
];

describe('utilidades del POS', () => {
  it('calcula subtotales y aplica el descuento sin permitir totales negativos', () => {
    const discounted: PosItem[] = [{ ...items[0], discount: '50' }];

    expect(lineSubtotal(items[0])).toBe(500);
    expect(lineSubtotal(discounted[0])).toBe(450);
    expect(cartSubtotal(discounted)).toBe(450);
    expect(cartTotal(items, '50')).toBe(550);
    expect(cartTotal(items, '900')).toBe(0);
    expect(cartTotal(items, '-50')).toBe(600);
    expect(toNumber('no-numero')).toBe(0);
  });

  it('consulta stock por almacén y calcula la disponibilidad de un combo', () => {
    expect(productStock(product, 1)).toBe(6);
    expect(productStock(product, 2)).toBe(1);
    expect(productStock(product, 3)).toBe(0);
    expect(comboStock(combo, [product, secondProduct], 1)).toBe(3);
    expect(itemStockLimit('product', 1, [product], [], 2)).toBe(1);
    expect(itemStockLimit('combo', 2, [product, secondProduct], [combo], 1)).toBe(3);
    expect(itemStockLimit('service', 9, [product], [combo], 1)).toBe(Number.POSITIVE_INFINITY);
    expect(itemStockLimit('product', 99, [product], [], 1)).toBe(0);
  });

  it('detecta líneas que superan el stock del almacén seleccionado', () => {
    expect(stockShortage(items, () => 5)).toBeNull();
    expect(stockShortage(items, (item) => (item.item_id === 3 ? 0 : 5))?.item_id).toBe(3);
  });

  it('selecciona el almacén por defecto y respeta el orden recibido', () => {
    const warehouses: PosWarehouse[] = [
      { id: 1, name: 'Principal', is_default: false },
      { id: 2, name: 'Sucursal', is_default: true }
    ];

    expect(defaultWarehouse(warehouses)).toBe('2');
    expect(defaultWarehouse(warehouses, 1)).toBe('1');
    expect(defaultWarehouse(warehouses, 99)).toBe('2');
    expect(defaultWarehouse(warehouses, null)).toBe('2');
    expect(defaultWarehouse([warehouses[0]])).toBe('1');
    expect(defaultWarehouse([])).toBe('');
  });

  it('construye pagos en efectivo, QR y mixtos', () => {
    expect(buildPayments('cash', 550, '', '', '')).toEqual([{ method: 'cash', amount: '550.00', reference: null }]);
    expect(buildPayments('qr', 550, '', '', ' QR-123 ')).toEqual([
      { method: 'qr', amount: '550.00', reference: 'QR-123' }
    ]);
    expect(buildPayments('mixed', 550, '200', '350', 'QR-123')).toEqual([
      { method: 'cash', amount: '200.00', reference: null },
      { method: 'qr', amount: '350.00', reference: 'QR-123' }
    ]);
  });

  it('valida los pagos antes de enviar la venta', () => {
    const base = {
      items,
      total: 550,
      discount: '0',
      method: 'cash' as const,
      cash: '',
      qr: '',
      reference: '',
      amountTendered: ''
    };

    expect(validatePosSale(base)).toBeNull();
    expect(validatePosSale({ ...base, items: [], total: 0 })).toBe('Agrega al menos un producto, combo o servicio.');
    expect(validatePosSale({ ...base, items: [{ ...items[0], discount: '-1' }] })).toBe(
      'El descuento de "Llanta 195/65 R15" no puede ser negativo.'
    );
    expect(validatePosSale({ ...base, items: [{ ...items[0], discount: '600' }] })).toBe(
      'El descuento de "Llanta 195/65 R15" no puede superar su importe.'
    );
    expect(validatePosSale({ ...base, discount: '-1' })).toBe('El descuento no puede ser negativo.');
    expect(validatePosSale({ ...base, discount: '700' })).toBe('El descuento no puede superar el subtotal.');
    expect(validatePosSale({ ...base, total: 0 })).toBe('El total de la venta debe ser mayor a cero.');
    expect(validatePosSale({ ...base, method: 'mixed', cash: '100', qr: '100' })).toContain(
      'la suma de efectivo y QR debe ser igual al total'
    );
    expect(validatePosSale({ ...base, method: 'mixed', cash: '550', qr: '0' })).toBeNull();
    expect(validatePosSale({ ...base, method: 'qr' })).toBe('Registra la referencia del pago QR.');
    expect(validatePosSale({ ...base, amountTendered: '10' })).toBe(
      'El efectivo recibido no cubre la parte en efectivo.'
    );
  });

  it('calcula el efectivo recibido, la porción QR y el cambio', () => {
    expect(tenderedAmount('cash', 550, '', '')).toBe(550);
    expect(tenderedAmount('mixed', 550, '600', '200')).toBe(600);
    expect(tenderedAmount('qr', 550, '', '')).toBe(0);
    expect(qrPortion('qr', 550, 0)).toBe(550);
    expect(qrPortion('mixed', 550, 350)).toBe(350);
    expect(qrPortion('mixed', 550, 700)).toBe(550);
    expect(qrPortion('cash', 550, 350)).toBe(0);
  });
});
