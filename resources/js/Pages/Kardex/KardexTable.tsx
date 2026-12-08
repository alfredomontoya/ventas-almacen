import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { formatDate, formatSignedQuantity, movementTypeLabel } from '@/Components/Phase4/format';
import type { MovementRecord } from '@/Components/Phase4/types';
import kardex from '@/routes/kardex';

function warehouseLabel(record: MovementRecord): string {
  return record.destination_warehouse_name
    ? `${record.warehouse_name} → ${record.destination_warehouse_name}`
    : record.warehouse_name;
}

const columns: CatalogColumn<MovementRecord>[] = [
  { key: 'warehouse', label: 'Almacén', render: (record) => warehouseLabel(record), sortKey: 'warehouse' },
  { key: 'type', label: 'Tipo', render: (record) => movementTypeLabel(record.type), sortKey: 'type' },
  {
    key: 'quantity',
    label: 'Cantidad',
    render: (record) => (
      <span className={record.quantity < 0 ? 'text-[var(--danger)]' : 'text-[var(--ok)]'}>
        {formatSignedQuantity(record.quantity)}
      </span>
    ),
    sortKey: 'quantity'
  },
  { key: 'balance', label: 'Saldo', render: (record) => record.balance_after, sortKey: 'balance' },
  { key: 'date', label: 'Fecha', render: (record) => formatDate(record.happened_at), sortKey: 'date' }
];

export function KardexTable({ movements }: { movements: MovementRecord[] }) {
  return (
    <CatalogTable
      caption="Movimientos de kardex"
      columns={columns}
      rows={movements}
      rowKey={(record) => record.id}
      rowHeaderLabel="Producto"
      rowHeaderSortKey="product"
      indexRoute={kardex.index}
      rowHeader={(record) => (
        <span className="flex flex-col">
          <span className="font-medium">{record.product_name}</span>
          <span className="text-xs text-[var(--muted)]">{record.sku}</span>
        </span>
      )}
    />
  );
}
