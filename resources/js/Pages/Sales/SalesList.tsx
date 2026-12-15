import { Link } from '@inertiajs/react';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { Pagination } from '@/Components/Common/Pagination';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import { formatDate, formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';
import sales from '@/routes/sales';
import { paymentStatusLabel, paymentStatusTone, saleStatusLabel, saleStatusTone } from './format';
import { SalesFilterBar } from './SalesFilterBar';
import type { SaleFilters, SaleRecord } from './types';

type Props = {
  records: Paginated<SaleRecord>;
  filters: SaleFilters;
  canCreate: boolean;
};

const columns: CatalogColumn<SaleRecord>[] = [
  { key: 'customer', label: 'Cliente', render: (record) => record.customer_name },
  { key: 'date', label: 'Fecha', render: (record) => formatDate(record.sale_date), sortKey: 'date' },
  { key: 'total', label: 'Total', render: (record) => formatMoney(record.total), sortKey: 'total' },
  {
    key: 'payment',
    label: 'Pago',
    render: (record) => (
      <Badge tone={paymentStatusTone(record.payment_status)}>{paymentStatusLabel(record.payment_status)}</Badge>
    ),
    sortKey: 'payment'
  },
  {
    key: 'status',
    label: 'Estado',
    render: (record) => <Badge tone={saleStatusTone(record.status)}>{saleStatusLabel(record.status)}</Badge>,
    sortKey: 'status'
  }
];

function Actions({ record }: { record: SaleRecord }) {
  return (
    <span className="flex flex-wrap gap-2">
      <ActionLink href={sales.show(record.id)}>Ver</ActionLink>
      <ActionLink href={sales.receipt(record.id)}>Comprobante</ActionLink>
    </span>
  );
}

export function SalesList({ records, filters, canCreate }: Props) {
  return (
    <Card>
      <ListHeader
        description="Consulta las ventas registradas, sus pagos y comprobantes."
        action={
          canCreate ? (
            <Link
              href={sales.pos()}
              className="inline-flex items-center rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)]"
            >
              Nueva venta
            </Link>
          ) : undefined
        }
      />
      <SalesFilterBar filters={filters} />
      <CatalogTable
        caption="Listado de ventas"
        columns={columns}
        rows={records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Venta"
        rowHeaderSortKey="number"
        indexRoute={sales.index}
        rowHeader={(record) => (
          <span className="flex flex-col">
            <span className="font-medium">{record.number}</span>
            <span className="text-xs text-[var(--muted)]">
              {record.warehouse_name} · {record.details_count} ítems
            </span>
          </span>
        )}
        actions={(record) => <Actions record={record} />}
      />
      <Pagination records={records} indexRoute={sales.index} />
    </Card>
  );
}
