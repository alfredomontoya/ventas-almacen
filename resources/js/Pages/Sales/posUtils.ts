import type {
  PaymentMethod,
  PosCombo,
  PosItem,
  PosItemType,
  PosProduct,
  PosWarehouse,
  SalePaymentPayload
} from './types';

export function defaultWarehouse(warehouses: PosWarehouse[], preferredId?: number | null): string {
  const preferred =
    preferredId !== null && preferredId !== undefined
      ? warehouses.find((warehouse) => warehouse.id === preferredId)
      : undefined;
  const found = preferred ?? warehouses.find((warehouse) => warehouse.is_default) ?? warehouses[0];

  return found ? String(found.id) : '';
}

export function today(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;

  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function toNumber(value: string | number | null | undefined): number {
  const parsed = Number(value ?? 0);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function lineSubtotal(item: PosItem): number {
  const discount = Math.max(0, toNumber(item.discount));

  return Math.max(0, item.quantity * toNumber(item.price) - discount);
}

export function cartSubtotal(items: PosItem[]): number {
  return items.reduce((total, item) => total + lineSubtotal(item), 0);
}

export function cartTotal(items: PosItem[], discount: string): number {
  return Math.max(0, cartSubtotal(items) - Math.max(0, toNumber(discount)));
}

export function productStock(product: PosProduct, warehouseId: number): number {
  return product.stocks.find((stock) => stock.warehouse_id === warehouseId)?.quantity ?? 0;
}

export function comboStock(combo: PosCombo, products: PosProduct[], warehouseId: number): number {
  if (combo.components.length === 0) {
    return 0;
  }

  return Math.min(
    ...combo.components.map((component) => {
      const product = products.find((candidate) => candidate.id === component.product_id);
      const stock = product ? productStock(product, warehouseId) : 0;

      return Math.floor(stock / component.quantity);
    })
  );
}

export function itemStockLimit(
  type: PosItemType,
  id: number,
  products: PosProduct[],
  combos: PosCombo[],
  warehouseId: number
): number {
  if (type === 'service') return Number.POSITIVE_INFINITY;
  if (type === 'product') {
    const product = products.find((candidate) => candidate.id === id);

    return product ? productStock(product, warehouseId) : 0;
  }
  const combo = combos.find((candidate) => candidate.id === id);

  return combo ? comboStock(combo, products, warehouseId) : 0;
}

export function stockShortage(items: PosItem[], limitFor: (item: PosItem) => number): PosItem | null {
  return items.find((item) => item.quantity > limitFor(item)) ?? null;
}

export function cashPortion(method: PaymentMethod, total: number, cash: number): number {
  if (method === 'cash') return total;
  if (method === 'mixed') return Math.max(0, Math.min(toNumber(cash), total));

  return 0;
}

export function qrPortion(method: PaymentMethod, total: number, qr: number): number {
  if (method === 'qr') return total;
  if (method === 'mixed') return Math.max(0, Math.min(toNumber(qr), total));

  return 0;
}

export function buildPayments(
  method: PaymentMethod,
  total: number,
  cash: string,
  qr: string,
  reference: string
): SalePaymentPayload[] {
  if (total <= 0) return [];

  if (method === 'cash') {
    return [{ method: 'cash', amount: total.toFixed(2), reference: null }];
  }

  if (method === 'qr') {
    return [{ method: 'qr', amount: total.toFixed(2), reference: reference.trim() }];
  }

  const payments: SalePaymentPayload[] = [];
  if (toNumber(cash) > 0) {
    payments.push({ method: 'cash', amount: toNumber(cash).toFixed(2), reference: null });
  }
  if (toNumber(qr) > 0) {
    payments.push({ method: 'qr', amount: toNumber(qr).toFixed(2), reference: reference.trim() });
  }

  return payments;
}

export function changeDue(method: PaymentMethod, total: number, amountTendered: string, cash: string): number {
  return Math.max(0, toNumber(amountTendered) - cashPortion(method, total, toNumber(cash)));
}

export function tenderedAmount(method: PaymentMethod, total: number, amountTendered: string, cash: string): number {
  const cashNeeded = cashPortion(method, total, toNumber(cash));

  return amountTendered.trim() === '' ? cashNeeded : toNumber(amountTendered);
}

export type PosValidationInput = {
  items: PosItem[];
  total: number;
  discount: string;
  method: PaymentMethod;
  cash: string;
  qr: string;
  reference: string;
  amountTendered: string;
  payTotal?: number;
};

export function validatePosSale(input: PosValidationInput): string | null {
  if (input.items.length === 0) return 'Agrega al menos un producto, combo o servicio.';
  const negativeLine = input.items.find((line) => toNumber(line.discount) < 0);
  if (negativeLine) return `El descuento de "${negativeLine.name}" no puede ser negativo.`;
  const invalidLine = input.items.find((line) => toNumber(line.discount) > line.quantity * toNumber(line.price));
  if (invalidLine) return `El descuento de "${invalidLine.name}" no puede superar su importe.`;
  if (toNumber(input.discount) < 0) return 'El descuento no puede ser negativo.';
  if (toNumber(input.discount) > cartSubtotal(input.items)) return 'El descuento no puede superar el subtotal.';
  if (input.total <= 0) return 'El total de la venta debe ser mayor a cero.';
  if (toNumber(input.cash) < 0 || toNumber(input.qr) < 0) return 'Los montos de pago no pueden ser negativos.';
  const payTotal = input.payTotal ?? input.total;
  if (payTotal <= 0) return null;
  if (input.method === 'mixed' && Math.abs(toNumber(input.cash) + toNumber(input.qr) - payTotal) >= 0.01) {
    return 'En el pago mixto, la suma de efectivo y QR debe ser igual al total.';
  }
  if (qrPortion(input.method, payTotal, toNumber(input.qr)) > 0 && input.reference.trim() === '') {
    return 'Registra la referencia del pago QR.';
  }

  const tendered = tenderedAmount(input.method, payTotal, input.amountTendered, input.cash);
  if (input.method !== 'qr' && tendered < cashPortion(input.method, payTotal, toNumber(input.cash))) {
    return 'El efectivo recibido no cubre la parte en efectivo.';
  }

  return null;
}
