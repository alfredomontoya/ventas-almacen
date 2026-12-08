const purchaseStatuses: Record<string, string> = {
  draft: 'Borrador',
  confirmed: 'Confirmada'
};

const movementTypes: Record<string, string> = {
  purchase_in: 'Compra',
  adjust_in: 'Ajuste ingreso',
  adjust_out: 'Ajuste egreso',
  transfer_in: 'Transferencia entrada',
  transfer_out: 'Transferencia salida',
  sale_out: 'Venta',
  sale_return: 'Anulación de venta'
};

export function formatMoney(value: string | number | null): string {
  return `Bs ${Number(value ?? 0).toFixed(2)}`;
}

export function formatDate(value: string | null): string {
  return value ? value.slice(0, 10) : '-';
}

export function formatDateTime(value: string | null): string {
  return value ? value.slice(0, 16).replace('T', ' ') : '-';
}

export function formatSignedQuantity(value: number): string {
  return value > 0 ? `+${value}` : String(value);
}

export function purchaseStatusLabel(status: string): string {
  return purchaseStatuses[status] ?? status;
}

export function movementTypeLabel(type: string): string {
  return movementTypes[type] ?? type;
}

export function toNumber(value: string | number | null): number {
  const parsed = Number(value ?? 0);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function toSelectOptions(items: { id: number; name: string }[]): { value: string; label: string }[] {
  return items.map((item) => ({ value: String(item.id), label: item.name }));
}

export const purchaseStatusOptions = [
  { value: '', label: 'Todos' },
  { value: 'draft', label: 'Borrador' },
  { value: 'confirmed', label: 'Confirmada' }
];

export const movementTypeOptions = [
  { value: '', label: 'Todos' },
  { value: 'purchase_in', label: 'Compra' },
  { value: 'adjust_in', label: 'Ajuste ingreso' },
  { value: 'adjust_out', label: 'Ajuste egreso' },
  { value: 'transfer_in', label: 'Transferencia entrada' },
  { value: 'transfer_out', label: 'Transferencia salida' },
  { value: 'sale_out', label: 'Venta' },
  { value: 'sale_return', label: 'Anulación de venta' }
];
