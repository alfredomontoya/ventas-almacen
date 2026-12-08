import type { CreditFrequency } from '../Sales/types';

export type CreditScheduleRow = {
  number: number;
  dueDate: string;
  principal: string;
  interest: string;
  total: string;
};

export type CreditPreview = {
  installment: string;
  interestTotal: string;
  totalToPay: string;
  lastDueDate: string;
  rows: CreditScheduleRow[];
};

function cents(value: number): number {
  return Math.round(value * 100);
}

export function moneyFromCents(value: number): string {
  return (value / 100).toFixed(2);
}

export function addMonths(date: string, months: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const base = new Date(Date.UTC(year, month - 1 + months, 1));
  const lastDay = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)).getUTCDate();
  base.setUTCDate(Math.min(day, lastDay));

  return base.toISOString().slice(0, 10);
}

export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);

  return new Date(Date.UTC(year, month - 1, day) + days * 86_400_000).toISOString().slice(0, 10);
}

export function defaultFirstDueDate(saleDate: string, frequency: CreditFrequency): string {
  return frequency === 'biweekly' ? addDays(saleDate, 14) : addMonths(saleDate, 1);
}

export function dueDateFor(firstDueDate: string, number: number, frequency: CreditFrequency): string {
  return frequency === 'biweekly' ? addDays(firstDueDate, 14 * (number - 1)) : addMonths(firstDueDate, number - 1);
}

function paymentCents(principalCents: number, rate: number, installments: number): number {
  if (rate <= 0) return Math.round(principalCents / installments);
  const factor = (rate * (1 + rate) ** installments) / ((1 + rate) ** installments - 1);

  return Math.round(principalCents * factor);
}

export function buildCreditPreview(
  principal: number,
  interestRate: number,
  installments: number,
  firstDueDate: string,
  frequency: CreditFrequency
): CreditPreview | null {
  if (principal <= 0 || installments < 1) return null;
  const periodsPerMonth = frequency === 'biweekly' ? 2 : 1;
  const rate = interestRate / 100 / periodsPerMonth;
  let balance = cents(principal);
  const payment = paymentCents(balance, rate, installments);
  const rows: CreditScheduleRow[] = [];

  for (let number = 1; number <= installments; number += 1) {
    const interest = Math.round(balance * rate);
    const principalPart = number === installments ? balance : Math.min(balance, payment - interest);
    const total = principalPart + interest;
    balance -= principalPart;
    rows.push({
      number,
      dueDate: dueDateFor(firstDueDate, number, frequency),
      principal: moneyFromCents(principalPart),
      interest: moneyFromCents(interest),
      total: moneyFromCents(total)
    });
  }

  return {
    installment: rows[0].total,
    interestTotal: moneyFromCents(rows.reduce((sum, row) => sum + cents(Number(row.interest)), 0)),
    totalToPay: moneyFromCents(rows.reduce((sum, row) => sum + cents(Number(row.total)), 0)),
    lastDueDate: rows.at(-1)?.dueDate ?? firstDueDate,
    rows
  };
}
