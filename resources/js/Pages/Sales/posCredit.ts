import { defaultFirstDueDate } from '@/Pages/Credits/creditUtils';
import { toNumber } from './posUtils';
import type { CreditDefaults, CreditFormValues, CreditFrequency } from './types';

export type CreditPayload = {
  down_payment: string;
  installments_count: number;
  first_due_date: string;
  frequency: CreditFrequency;
  interest_rate: string;
  notes: string;
};

export function defaultCreditValues(defaults: CreditDefaults, saleDate: string): CreditFormValues {
  return {
    down_payment: '0',
    installments_count: '6',
    first_due_date: defaultFirstDueDate(saleDate, defaults.frequency),
    frequency: defaults.frequency,
    interest_rate: defaults.interest_rate,
    notes: ''
  };
}

export function creditPrincipal(total: number, downPayment: string): number {
  return Math.max(0, Math.round((total - toNumber(downPayment)) * 100) / 100);
}

export function validateCreditTerms(total: number, saleDate: string, values: CreditFormValues): string | null {
  const downPayment = toNumber(values.down_payment);
  const installments = Number(values.installments_count);
  const rate = toNumber(values.interest_rate);

  if (downPayment < 0) return 'La cuota inicial no puede ser negativa.';
  if (downPayment >= total) return 'La cuota inicial debe ser menor al total de la venta.';
  if (!Number.isInteger(installments) || installments < 1 || installments > 120) {
    return 'El número de cuotas debe estar entre 1 y 120.';
  }
  if (!values.first_due_date) return 'Registra la primera fecha de vencimiento.';
  if (values.first_due_date < saleDate) return 'La primera cuota no puede vencer antes de la venta.';
  if (rate < 0 || rate > 100) return 'La tasa de interés debe estar entre 0 y 100.';

  return null;
}

export function buildCreditPayload(values: CreditFormValues): CreditPayload {
  return {
    down_payment: toNumber(values.down_payment).toFixed(2),
    installments_count: Number(values.installments_count),
    first_due_date: values.first_due_date,
    frequency: values.frequency,
    interest_rate: toNumber(values.interest_rate).toFixed(2),
    notes: values.notes
  };
}
