import { Badge } from '@/Components/Phase4/Badge';
import { formatDate, formatDateTime, formatMoney } from '@/Components/Phase4/format';
import { paymentStatusLabel, paymentStatusTone, paymentTypeLabel, saleStatusLabel, saleStatusTone } from './format';
import type { SaleDetailRecord } from './types';

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[var(--muted)]">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}

export function SaleSummary({ sale }: { sale: SaleDetailRecord }) {
  return (
    <div className="space-y-4">
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Número" value={sale.number} />
        <Field label="Fecha" value={formatDate(sale.sale_date)} />
        <Field label="Cliente" value={sale.customer_name} />
        <Field label="Almacén" value={sale.warehouse_name} />
        <Field label="Vendedor" value={sale.user_name ?? '-'} />
        <Field label="Tipo de pago" value={paymentTypeLabel(sale.payment_type)} />
        <Field label="Comprobante" value={sale.confirmed_at ? formatDateTime(sale.confirmed_at) : '-'} />
        <div>
          <dt className="text-xs text-[var(--muted)]">Estado</dt>
          <dd>
            <Badge tone={saleStatusTone(sale.status)}>{saleStatusLabel(sale.status)}</Badge>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[var(--muted)]">Pago</dt>
          <dd>
            <Badge tone={paymentStatusTone(sale.payment_status)}>{paymentStatusLabel(sale.payment_status)}</Badge>
          </dd>
        </div>
      </dl>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Subtotal" value={formatMoney(sale.subtotal)} />
        <Field label="Descuento" value={formatMoney(sale.discount)} />
        <Field label="Total" value={formatMoney(sale.total)} />
        <Field label="Recibido" value={formatMoney(sale.amount_tendered)} />
        <Field label="Cambio" value={formatMoney(sale.change_due)} />
        {sale.cancelled_at ? <Field label="Anulada" value={formatDateTime(sale.cancelled_at)} /> : null}
      </dl>
      {sale.notes ? <p className="text-sm text-[var(--muted)]">Notas: {sale.notes}</p> : null}
    </div>
  );
}
