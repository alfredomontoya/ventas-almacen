import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import { buildCreditPreview } from '@/Pages/Credits/creditUtils';
import { creditPrincipal } from './posCredit';
import { toNumber } from './posUtils';
import type { CreditFormValues } from './types';

type Props = {
  total: number;
  enabled: boolean;
  values: CreditFormValues;
  errors: Record<string, string>;
  onEnabledChange: (enabled: boolean) => void;
  onChange: (key: keyof CreditFormValues, value: string) => void;
};

const frequencies = [
  { value: 'monthly', label: 'Mensual' },
  { value: 'biweekly', label: 'Quincenal' }
];

function Preview({ total, values }: { total: number; values: CreditFormValues }) {
  const principal = creditPrincipal(total, values.down_payment);
  const preview = buildCreditPreview(
    principal,
    toNumber(values.interest_rate),
    Number(values.installments_count),
    values.first_due_date,
    values.frequency
  );

  if (!preview) {
    return <p className="text-sm text-[var(--muted)]">Completa los datos para ver la simulación.</p>;
  }

  return (
    <div className="space-y-1 rounded-md border border-[var(--border)] p-3 text-sm">
      <div className="flex justify-between">
        <span className="text-[var(--muted)]">Capital financiado</span>
        <span className="font-medium">{formatMoney(principal)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-[var(--muted)]">Cuota estimada</span>
        <span className="font-medium">{formatMoney(preview.installment)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-[var(--muted)]">Interés total</span>
        <span>{formatMoney(preview.interestTotal)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-[var(--muted)]">Total a pagar</span>
        <span className="font-medium">{formatMoney(preview.totalToPay)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-[var(--muted)]">Último vencimiento</span>
        <span>{preview.lastDueDate}</span>
      </div>
    </div>
  );
}

export function PosCreditFields({ total, enabled, values, errors, onEnabledChange, onChange }: Props) {
  return (
    <Card title="Tipo de venta y financiamiento">
      <fieldset className="mb-3 space-y-2">
        <legend className="text-sm font-medium">¿Cómo se paga la venta?</legend>
        <div className="flex flex-wrap gap-2">
          {[
            { value: false, label: 'Contado', id: 'sale-type-cash' },
            { value: true, label: 'Crédito', id: 'sale-type-credit' }
          ].map((option) => (
            <label
              key={option.label}
              htmlFor={option.id}
              className={`cursor-pointer rounded-md border px-3 py-2 text-sm ${
                enabled === option.value ? 'border-[var(--primary)] font-medium' : 'border-[var(--border)]'
              }`}
            >
              <input
                id={option.id}
                type="radio"
                name="payment_type"
                checked={enabled === option.value}
                onChange={() => onEnabledChange(option.value)}
                className="mr-2"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      {enabled ? (
        <div className="space-y-3">
          <p className="text-sm text-[var(--muted)]">
            La venta a crédito requiere un cliente registrado. La cuota inicial se cobra ahora y el saldo se financia.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              field="credit.down_payment"
              label="Cuota inicial (Bs)"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={values.down_payment}
              onChange={(value) => onChange('down_payment', value)}
              error={errors['credit.down_payment']}
            />
            <TextField
              field="credit.installments_count"
              label="Número de cuotas"
              type="number"
              min="1"
              max="120"
              step="1"
              inputMode="numeric"
              value={values.installments_count}
              onChange={(value) => onChange('installments_count', value)}
              error={errors['credit.installments_count']}
            />
            <TextField
              field="credit.first_due_date"
              label="Primer vencimiento"
              type="date"
              value={values.first_due_date}
              onChange={(value) => onChange('first_due_date', value)}
              error={errors['credit.first_due_date']}
            />
            <SelectField
              field="credit.frequency"
              label="Frecuencia"
              value={values.frequency}
              options={frequencies}
              onChange={(value) => onChange('frequency', value)}
              error={errors['credit.frequency']}
            />
            <TextField
              field="credit.interest_rate"
              label="Tasa mensual (%)"
              type="number"
              min="0"
              max="100"
              step="0.01"
              inputMode="decimal"
              value={values.interest_rate}
              onChange={(value) => onChange('interest_rate', value)}
              error={errors['credit.interest_rate']}
            />
            <TextField
              field="credit.notes"
              label="Notas del crédito"
              value={values.notes}
              onChange={(value) => onChange('notes', value)}
              error={errors['credit.notes']}
            />
          </div>
          <Preview total={total} values={values} />
        </div>
      ) : null}
    </Card>
  );
}
