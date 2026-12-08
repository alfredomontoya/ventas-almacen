import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { Option } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import type { InventoryFilters, InventoryRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';
import inventory from '@/routes/inventory';
import { InventoryFilterBar } from './InventoryFilterBar';

type Props = {
  records: Paginated<InventoryRecord>;
  filters: InventoryFilters;
  warehouses: Option[];
  canAdjust: boolean;
  canTransfer: boolean;
  onAdjust: (record: InventoryRecord) => void;
  onTransfer: (record: InventoryRecord) => void;
};

const columns: CatalogColumn<InventoryRecord>[] = [
  { key: 'warehouse', label: 'Almacén', render: (record) => record.warehouse_name, sortKey: 'warehouse' },
  { key: 'quantity', label: 'Cantidad', render: (record) => record.quantity, sortKey: 'quantity' },
  { key: 'minimum', label: 'Stock mínimo', render: (record) => record.minimum_stock, sortKey: 'minimum' },
  {
    key: 'status',
    label: 'Estado',
    render: (record) =>
      record.quantity <= record.minimum_stock ? (
        <Badge tone="danger">Stock bajo</Badge>
      ) : (
        <Badge tone="ok">Disponible</Badge>
      )
  }
];

function Actions({ record, props }: { record: InventoryRecord; props: Props }) {
  return (
    <span className="flex gap-2">
      {props.canAdjust && (
        <Button variant="ghost" onClick={() => props.onAdjust(record)}>
          Ajustar
        </Button>
      )}
      {props.canTransfer && (
        <Button variant="ghost" onClick={() => props.onTransfer(record)}>
          Transferir
        </Button>
      )}
    </span>
  );
}

export function InventoryList(props: Props) {
  return (
    <Card>
      <ListHeader description="Consulta el stock por producto y almacén." />
      <InventoryFilterBar filters={props.filters} warehouses={props.warehouses} />
      <CatalogTable
        caption="Listado de inventario"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Producto"
        rowHeaderSortKey="product"
        indexRoute={inventory.index}
        rowHeader={(record) => (
          <span className="flex flex-col">
            <span className="font-medium">{record.product_name}</span>
            <span className="text-xs text-[var(--muted)]">{record.sku}</span>
          </span>
        )}
        actions={(record) => <Actions record={record} props={props} />}
      />
      <Pagination records={props.records} indexRoute={inventory.index} />
    </Card>
  );
}
