import type { BadgeTone } from '@/Components/Phase4/Badge';

const creditStatuses: Record<string, string> = {
  pending: 'Pendiente',
  active: 'Activo',
  overdue: 'Vencido',
  cancelled: 'Cancelado',
  annulled: 'Anulado'
};

export const creditStatusOptions = [
  { value: '', label: 'Todos' },
  { value: 'pending', label: 'Pendiente' },
  { value: 'active', label: 'Activo' },
  { value: 'overdue', label: 'Vencido' },
  { value: 'cancelled', label: 'Cancelado' },
  { value: 'annulled', label: 'Anulado' }
];

const installmentStatuses: Record<string, string> = {
  pending: 'Pendiente',
  partial: 'Parcial',
  paid: 'Pagada',
  overdue: 'Vencida',
  cancelled: 'Cancelada'
};

const paymentStatuses: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  reversed: 'Reversado',
  cancelled: 'Cancelado'
};

const methods: Record<string, string> = {
  cash: 'Efectivo',
  qr: 'QR'
};

const frequencies: Record<string, string> = {
  monthly: 'Mensual',
  biweekly: 'Quincenal'
};

export function creditStatusLabel(status: string): string {
  return creditStatuses[status] ?? status;
}

export function creditStatusTone(status: string): BadgeTone {
  if (status === 'active' || status === 'cancelled') return 'ok';
  if (status === 'overdue' || status === 'annulled') return 'danger';

  return 'warn';
}

export function installmentStatusLabel(status: string): string {
  return installmentStatuses[status] ?? status;
}

export function installmentStatusTone(status: string): BadgeTone {
  if (status === 'paid') return 'ok';
  if (status === 'overdue') return 'danger';
  if (status === 'partial') return 'warn';

  return 'muted';
}

export function creditPaymentStatusLabel(status: string): string {
  return paymentStatuses[status] ?? status;
}

export function creditPaymentStatusTone(status: string): BadgeTone {
  if (status === 'confirmed') return 'ok';
  if (status === 'pending') return 'warn';
  if (status === 'reversed' || status === 'cancelled') return 'danger';

  return 'muted';
}

export function creditMethodLabel(method: string): string {
  return methods[method] ?? method;
}

export function creditFrequencyLabel(frequency: string): string {
  return frequencies[frequency] ?? frequency;
}
