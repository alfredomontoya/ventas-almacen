import { describe, expect, it } from 'vitest';
import { buildCreditPreview } from '@/Pages/Credits/creditUtils';
import { buildCreditPayload, creditPrincipal, defaultCreditValues, validateCreditTerms } from './posCredit';
import type { CreditDefaults, CreditFormValues } from './types';

const defaults: CreditDefaults = { interest_rate: '3.00', frequency: 'monthly' };

const values: CreditFormValues = {
  down_payment: '200.00',
  installments_count: '6',
  first_due_date: '2027-01-02',
  frequency: 'monthly',
  interest_rate: '3.00',
  notes: 'Cliente frecuente'
};

describe('financiamiento del POS', () => {
  it('inicializa los valores con la configuración de la empresa', () => {
    const result = defaultCreditValues(defaults, '2026-12-02');

    expect(result.frequency).toBe('monthly');
    expect(result.interest_rate).toBe('3.00');
    expect(result.first_due_date).toBe('2027-01-02');
    expect(result.down_payment).toBe('0');
  });

  it('calcula el capital financiado y arma el payload del crédito', () => {
    expect(creditPrincipal(1000, '200')).toBe(800);
    expect(creditPrincipal(1000, '1200')).toBe(0);

    expect(buildCreditPayload(values)).toEqual({
      down_payment: '200.00',
      installments_count: 6,
      first_due_date: '2027-01-02',
      frequency: 'monthly',
      interest_rate: '3.00',
      notes: 'Cliente frecuente'
    });
  });

  it('valida cuota inicial, cuotas, fecha y tasa', () => {
    expect(validateCreditTerms(1000, '2026-12-02', values)).toBeNull();
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, down_payment: '-1' })).toContain('negativa');
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, down_payment: '1000' })).toContain('menor al total');
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, installments_count: '0' })).toContain('entre 1 y 120');
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, first_due_date: '' })).toContain('primera fecha');
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, first_due_date: '2026-12-01' })).toContain(
      'antes de la venta'
    );
    expect(validateCreditTerms(1000, '2026-12-02', { ...values, interest_rate: '150' })).toContain('entre 0 y 100');
  });

  it('simula la amortización francesa con la última cuota ajustada', () => {
    const preview = buildCreditPreview(800, 3, 6, '2026-02-02', 'monthly');

    expect(preview?.installment).toBe('147.68');
    expect(preview?.interestTotal).toBe('86.07');
    expect(preview?.totalToPay).toBe('886.07');
    expect(preview?.rows).toHaveLength(6);
    expect(preview?.rows[5].total).toBe('147.67');
    expect(preview?.lastDueDate).toBe('2026-07-02');
  });
});
