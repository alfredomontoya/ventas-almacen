import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Badge } from '@/Components/Phase4/Badge';
import { formatDate, formatMoney } from '@/Components/Phase4/format';
import credits from '@/routes/credits';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';
import { creditFrequencyLabel, creditStatusLabel, creditStatusTone } from './format';
import type { CreditRecord } from './types';

const columns: CatalogColumn<CreditRecord>[] = [
  { key: 'customer', label: 'Cliente', render: (record) => record.customer_name ?? '-' },
  { key: 'start', label: 'Inicio', render: (record) => formatDate(record.start_date), sortKey: 'start' },
  {
    key: 'installments',
    label: 'Cuotas',
    render: (record) => `${record.installments_count} ${creditFrequencyLabel(record.frequency)}`
  },
  { key: 'total', label: 'Total', render: (record) => formatMoney(record.total_amount), sortKey: 'total' },
  { key: 'paid', label: 'Pagado', render: (record) => formatMoney(record.paid_amount), sortKey: 'paid' },
  { key: 'balance', label: 'Saldo', render: (record) => formatMoney(record.balance), sortKey: 'balance' },
  {
    key: 'next',
    label: 'Próximo vencimiento',
    render: (record) => formatDate(record.next_due_date),
    sortKey: 'next'
  },
  {
    key: 'status',
    label: 'Estado',
    render: (record) => (
      <span className="flex flex-wrap items-center gap-1">
        <Badge tone={creditStatusTone(record.status)}>{creditStatusLabel(record.status)}</Badge>
        {record.overdue_count > 0 ? <Badge tone="danger">{record.overdue_count} vencidas</Badge> : null}
      </span>
    ),
    sortKey: 'status'
  }
];

export function CreditList({
  records,
  indexRoute
}: {
  records: CreditRecord[];
  indexRoute?: (options?: RouteQueryOptions) => RouteDefinition<'get'>;
}) {
  return (
    <CatalogTable
      caption="Listado de créditos"
      columns={columns}
      rows={records}
      rowHeaderLabel="Crédito"
      rowHeaderSortKey="number"
      rowHeader={(record) => record.number}
      rowKey={(record) => record.id}
      indexRoute={indexRoute}
      actions={(record) => <ActionLink href={credits.show(record.id)}>Ver</ActionLink>}
    />
  );
}
