import { Head, Link } from '@inertiajs/react';
import { formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { useCan } from '@/Lib/can';
import sales from '@/routes/sales';
import { paymentRecordLabel, paymentStatusLabel, paymentTypeLabel, saleStatusLabel } from './format';
import type { SaleDetailRecord, SaleReceiptCompany } from './types';

type Props = { sale: SaleDetailRecord; company: SaleReceiptCompany };

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

export default function SaleReceipt({ sale, company }: Props) {
  const can = useCan();
  const secondaryClass =
    'inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--hover)]';

  return (
    <div className="min-h-screen bg-[var(--bg)] p-4 text-[var(--text)] print:bg-white print:p-0 print:text-black">
      <Head title={`Comprobante ${sale.number}`} />
      <div className="mx-auto max-w-3xl space-y-4">
        <div role="group" aria-label="Acciones del comprobante" className="flex flex-wrap gap-2 print:hidden">
          {can('sales.create') && (
            <Link
              href={sales.pos()}
              prefetch="hover"
              className="inline-flex items-center rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-semibold text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)]"
            >
              Nueva venta
            </Link>
          )}
          <Link href={sales.show(sale.id)} className={secondaryClass}>
            Ver venta
          </Link>
          <Button type="button" variant="ghost" onClick={() => window.print()}>
            Imprimir
          </Button>
        </div>
        <article className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow-sm)] print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          <header className="border-b border-[var(--border)] pb-4 text-center print:border-black">
            <h1 className="text-xl font-semibold">{company.name}</h1>
            {company.nit ? <p className="text-sm">NIT: {company.nit}</p> : null}
            {company.address ? <p className="text-sm">{company.address}</p> : null}
            {company.phone ? <p className="text-sm">Tel: {company.phone}</p> : null}
          </header>
          <section className="grid gap-2 border-b border-[var(--border)] py-4 sm:grid-cols-2 print:border-black">
            <Line label="Comprobante" value={sale.number} />
            <Line label="Fecha" value={sale.sale_date} />
            <Line label="Cliente" value={sale.customer_name} />
            <Line label="Almacén" value={sale.warehouse_name} />
            <Line label="Vendedor" value={sale.user_name ?? '-'} />
            <Line label="Estado" value={saleStatusLabel(sale.status)} />
            <Line label="Pago" value={paymentStatusLabel(sale.payment_status)} />
          </section>
          <table className="mt-4 w-full border-collapse text-sm">
            <caption className="visually-hidden">Detalle del comprobante</caption>
            <thead>
              <tr className="border-b border-[var(--border)] text-left print:border-black">
                <th className="py-2">Descripción</th>
                <th className="py-2 text-right">Cant.</th>
                <th className="py-2 text-right">Precio</th>
                <th className="py-2 text-right">Desc.</th>
                <th className="py-2 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {sale.details.map((line) => (
                <tr key={line.id} className="border-b border-[var(--border)] print:border-black">
                  <td className="py-2">
                    {line.name}
                    {line.sku ? <span className="block text-xs text-[var(--muted)]">{line.sku}</span> : null}
                  </td>
                  <td className="py-2 text-right">{line.quantity}</td>
                  <td className="py-2 text-right">{formatMoney(line.unit_price)}</td>
                  <td className="py-2 text-right">{formatMoney(line.discount)}</td>
                  <td className="py-2 text-right">{formatMoney(line.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <section className="mt-4 ml-auto max-w-xs space-y-1">
            <Line label="Subtotal" value={formatMoney(sale.subtotal)} />
            <Line label="Descuento" value={formatMoney(sale.discount)} />
            <Line label="Total" value={formatMoney(sale.total)} />
            <Line label="Recibido" value={formatMoney(sale.amount_tendered)} />
            <Line label="Cambio" value={formatMoney(sale.change_due)} />
          </section>
          <section className="mt-4 border-t border-[var(--border)] pt-3 print:border-black">
            <h2 className="text-sm font-semibold">Pagos</h2>
            {sale.payments.map((payment) => (
              <Line
                key={payment.id}
                label={`${paymentTypeLabel(payment.method)} · ${paymentRecordLabel(payment.status)}${
                  payment.reference ? ` · ${payment.reference}` : ''
                }`}
                value={formatMoney(payment.amount)}
              />
            ))}
          </section>
          {sale.credit ? (
            <section className="mt-4 border-t border-[var(--border)] pt-3 print:border-black">
              <h2 className="text-sm font-semibold">Crédito {sale.credit.number}</h2>
              <Line label="Capital financiado" value={formatMoney(sale.credit.principal_amount)} />
              <Line label="Interés total" value={formatMoney(sale.credit.interest_total)} />
              <Line label="Total a pagar" value={formatMoney(sale.credit.total_amount)} />
              <Line
                label="Cuotas"
                value={`${sale.credit.installments_count} de ${formatMoney(sale.credit.installment_amount)}`}
              />
              <Line label="Primer vencimiento" value={sale.credit.first_due_date} />
            </section>
          ) : null}
          {company.footer ? <p className="mt-6 text-center text-sm">{company.footer}</p> : null}
        </article>
      </div>
    </div>
  );
}
