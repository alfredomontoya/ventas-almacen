import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { Option } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import { formatDate, formatMoney, purchaseStatusLabel } from '@/Components/Phase4/format';
import type { PurchaseFilters, PurchaseRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import purchaseRoutes from '@/routes/purchases';
import type { Paginated } from '@/Types/app';
import { PurchaseFilterBar } from './PurchaseFilterBar';

type Props = {
  records: Paginated<PurchaseRecord>;
  filters: PurchaseFilters;
  suppliers: Option[];
  canCreate: boolean;
  canEdit: boolean;
  canConfirm: boolean;
  onCreate: () => void;
  onEdit: (record: PurchaseRecord) => void;
  onConfirm: (record: PurchaseRecord) => void;
};

const columns: CatalogColumn<PurchaseRecord>[] = [
  { key: 'supplier', label: 'Proveedor', render: (record) => record.supplier_name },
  { key: 'date', label: 'Fecha', render: (record) => formatDate(record.purchase_date), sortKey: 'date' },
  { key: 'total', label: 'Total', render: (record) => formatMoney(record.total), sortKey: 'total' },
  {
    key: 'status',
    label: 'Estado',
    render: (record) => (
      <Badge tone={record.status === 'confirmed' ? 'ok' : 'warn'}>{purchaseStatusLabel(record.status)}</Badge>
    ),
    sortKey: 'status'
  }
];

function Actions({ record, props }: { record: PurchaseRecord; props: Props }) {
  const draft = record.status === 'draft';

  return (
    <span className="flex flex-wrap gap-2">
      <ActionLink href={purchaseRoutes.show(record.id)}>Ver</ActionLink>
      {draft && props.canEdit && (
        <Button variant="ghost" onClick={() => props.onEdit(record)}>
          Editar
        </Button>
      )}
      {draft && props.canConfirm && (
        <Button variant="ghost" onClick={() => props.onConfirm(record)}>
          Confirmar
        </Button>
      )}
    </span>
  );
}

export function PurchaseList(props: Props) {
  return (
    <Card>
      <ListHeader
        description="Registra compras y confírmalas para ingresar stock."
        action={props.canCreate ? <Button onClick={props.onCreate}>Nueva compra</Button> : undefined}
      />
      <PurchaseFilterBar filters={props.filters} suppliers={props.suppliers} />
      <CatalogTable
        caption="Listado de compras"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Compra"
        rowHeaderSortKey="number"
        indexRoute={purchaseRoutes.index}
        rowHeader={(record) => (
          <span className="flex flex-col">
            <span className="font-medium">{record.number}</span>
            <span className="text-xs text-[var(--muted)]">{record.warehouse_name}</span>
          </span>
        )}
        actions={(record) => <Actions record={record} props={props} />}
      />
      <Pagination records={props.records} indexRoute={purchaseRoutes.index} />
    </Card>
  );
}
