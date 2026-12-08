import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import type { WarehouseRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';

type Props = {
  records: Paginated<WarehouseRecord>;
  filters: Filters;
  routes: CrudRoutes;
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onCreate: () => void;
  onEdit: (record: WarehouseRecord) => void;
  onToggle: (record: WarehouseRecord) => void;
};

const columns: CatalogColumn<WarehouseRecord>[] = [
  { key: 'address', label: 'Dirección', render: (record) => record.address ?? '-' },
  {
    key: 'default',
    label: 'Predeterminado',
    render: (record) => <Badge tone={record.is_default ? 'ok' : 'muted'}>{record.is_default ? 'Sí' : 'No'}</Badge>,
    sortKey: 'default'
  },
  {
    key: 'active',
    label: 'Estado',
    render: (record) => <Badge tone={record.active ? 'ok' : 'muted'}>{record.active ? 'Activo' : 'Inactivo'}</Badge>,
    sortKey: 'active'
  }
];

function Actions({ record, props }: { record: WarehouseRecord; props: Props }) {
  return (
    <span className="flex gap-2">
      {props.canEdit && (
        <Button variant="ghost" onClick={() => props.onEdit(record)}>
          Editar
        </Button>
      )}
      {props.canToggle && (
        <Button variant="ghost" onClick={() => props.onToggle(record)}>
          {record.active ? 'Desactivar' : 'Activar'}
        </Button>
      )}
    </span>
  );
}

export function WarehouseList(props: Props) {
  return (
    <Card>
      <ListHeader
        description="Define los almacenes disponibles para el inventario."
        action={props.canCreate ? <Button onClick={props.onCreate}>Nuevo almacén</Button> : undefined}
      />
      <CatalogFilters filters={props.filters} indexRoute={props.routes.index} />
      <CatalogTable
        caption="Listado de almacenes"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Almacén"
        rowHeaderSortKey="name"
        indexRoute={props.routes.index}
        rowHeader={(record) => (
          <span className="flex flex-col">
            <span className="font-medium">{record.name}</span>
            <span className="text-xs text-[var(--muted)]">{record.code}</span>
          </span>
        )}
        actions={(record) => <Actions record={record} props={props} />}
      />
      <Pagination records={props.records} indexRoute={props.routes.index} />
    </Card>
  );
}
