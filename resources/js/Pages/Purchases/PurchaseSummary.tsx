import type { ReactNode } from 'react';
import { Badge } from '@/Components/Phase4/Badge';
import { formatDate, formatDateTime, formatMoney, purchaseStatusLabel } from '@/Components/Phase4/format';
import type { PurchaseDetailRecord } from '@/Components/Phase4/types';

export function PurchaseSummary({ purchase }: { purchase: PurchaseDetailRecord }) {
  const items: [string, ReactNode][] = [
    ['Proveedor', purchase.supplier_name],
    ['Almacén', purchase.warehouse_name],
    ['Fecha', formatDate(purchase.purchase_date)],
    ['Factura', purchase.invoice_number ?? '-'],
    [
      'Estado',
      <Badge key="status" tone={purchase.status === 'confirmed' ? 'ok' : 'warn'}>
        {purchaseStatusLabel(purchase.status)}
      </Badge>
    ],
    ['Subtotal', formatMoney(purchase.subtotal)],
    ['Descuento', formatMoney(purchase.discount)],
    ['Total', formatMoney(purchase.total)],
    ['Confirmada', formatDateTime(purchase.confirmed_at)],
    ['Productos', String(purchase.details_count)],
    ['Notas', purchase.notes ?? '-']
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs uppercase text-[var(--muted)]">{label}</dt>
          <dd className="text-sm">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
