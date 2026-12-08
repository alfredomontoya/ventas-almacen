import { Badge } from '@/Components/Phase4/Badge';
import { formatDate, formatDateTime, formatMoney } from '@/Components/Phase4/format';
import { creditFrequencyLabel, creditStatusLabel, creditStatusTone } from './format';
import type { CreditDetailRecord } from './types';

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[var(--muted)]">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

export function CreditSummary({ credit }: { credit: CreditDetailRecord }) {
  return (
    <div className="space-y-4">
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Crédito" value={credit.number} />
        <Field label="Venta" value={credit.sale_number ?? '-'} />
        <Field label="Cliente" value={credit.customer_name ?? '-'} />
        <Field label="Registrado por" value={credit.user_name ?? '-'} />
        <Field label="Inicio" value={formatDate(credit.start_date)} />
        <Field label="Primer vencimiento" value={formatDate(credit.first_due_date)} />
        <Field label="Frecuencia" value={creditFrequencyLabel(credit.frequency)} />
        <Field label="Cuotas" value={`${credit.installments_count} de ${formatMoney(credit.installment_amount)}`} />
        <div>
          <dt className="text-xs text-[var(--muted)]">Estado</dt>
          <dd>
            <Badge tone={creditStatusTone(credit.status)}>{creditStatusLabel(credit.status)}</Badge>
          </dd>
        </div>
        <Field label="Tasa mensual" value={`${credit.interest_rate}%`} />
        {credit.annulled_at ? <Field label="Anulado" value={formatDateTime(credit.annulled_at)} /> : null}
      </dl>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Total venta" value={formatMoney(credit.sale_total)} />
        <Field label="Cuota inicial" value={formatMoney(credit.down_payment)} />
        <Field label="Capital financiado" value={formatMoney(credit.principal_amount)} />
        <Field label="Interés total" value={formatMoney(credit.interest_total)} />
        <Field label="Total a pagar" value={formatMoney(credit.total_amount)} />
        <Field label="Pagado" value={formatMoney(credit.paid_amount)} />
        <Field label="Saldo" value={formatMoney(credit.balance)} />
        <Field label="Próximo vencimiento" value={formatDate(credit.next_due_date)} />
      </dl>
      {credit.notes ? <p className="text-sm text-[var(--muted)]">Notas: {credit.notes}</p> : null}
    </div>
  );
}
