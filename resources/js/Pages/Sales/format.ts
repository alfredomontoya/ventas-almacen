import type { BadgeTone } from '@/Components/Phase4/Badge';

const saleStatuses: Record<string, string> = {
  draft: 'Borrador',
  confirmed: 'Confirmada',
  cancelled: 'Anulada'
};

const paymentTypes: Record<string, string> = {
  cash: 'Efectivo',
  qr: 'QR',
  mixed: 'Mixto',
  credit: 'Crédito'
};

const paymentStatuses: Record<string, string> = {
  paid: 'Pagada',
  pending: 'Pago pendiente',
  partial: 'Pago parcial',
  financed: 'Financiada'
};

const paymentMethods: Record<string, string> = {
  cash: 'Efectivo',
  qr: 'QR'
};

const paymentRecords: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  reversed: 'Reversado',
  cancelled: 'Cancelado'
};

export function saleStatusLabel(status: string): string {
  return saleStatuses[status] ?? status;
}

export function saleStatusTone(status: string): BadgeTone {
  if (status === 'confirmed') return 'ok';
  if (status === 'cancelled') return 'danger';

  return 'warn';
}

export function paymentTypeLabel(type: string): string {
  return paymentTypes[type] ?? type;
}

export function paymentStatusLabel(status: string): string {
  return paymentStatuses[status] ?? status;
}

export function paymentStatusTone(status: string): BadgeTone {
  if (status === 'paid') return 'ok';
  if (status === 'pending') return 'warn';
  if (status === 'financed') return 'warn';

  return 'muted';
}

export function paymentMethodLabel(method: string): string {
  return paymentMethods[method] ?? method;
}

export function paymentRecordLabel(status: string): string {
  return paymentRecords[status] ?? status;
}

export function paymentRecordTone(status: string): BadgeTone {
  if (status === 'confirmed') return 'ok';
  if (status === 'pending') return 'warn';
  if (status === 'reversed' || status === 'cancelled') return 'danger';

  return 'muted';
}
