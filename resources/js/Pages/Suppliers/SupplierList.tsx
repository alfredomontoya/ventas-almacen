import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import type { SupplierRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';

type Props = {
  records: Paginated<SupplierRecord>;
  filters: Filters;
  routes: CrudRoutes;
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onCreate: () => void;
  onEdit: (record: SupplierRecord) => void;
  onToggle: (record: SupplierRecord) => void;
};

const columns: CatalogColumn<SupplierRecord>[] = [
  { key: 'nit', label: 'NIT', render: (record) => record.nit, sortKey: 'nit' },
  { key: 'contact', label: 'Contacto', render: (record) => record.contact_person ?? '-', sortKey: 'contact' },
  { key: 'phone', label: 'Teléfono', render: (record) => record.phone ?? '-', sortKey: 'phone' },
  {
    key: 'active',
    label: 'Estado',
    render: (record) => <Badge tone={record.active ? 'ok' : 'muted'}>{record.active ? 'Activo' : 'Inactivo'}</Badge>,
    sortKey: 'active'
  }
];

function Actions({ record, props }: { record: SupplierRecord; props: Props }) {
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

export function SupplierList(props: Props) {
  return (
    <Card>
      <ListHeader
        description="Administra proveedores y sus datos de contacto."
        action={props.canCreate ? <Button onClick={props.onCreate}>Nuevo proveedor</Button> : undefined}
      />
      <CatalogFilters filters={props.filters} indexRoute={props.routes.index} />
      <CatalogTable
        caption="Listado de proveedores"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Proveedor"
        rowHeaderSortKey="name"
        indexRoute={props.routes.index}
        rowHeader={(record) => (
          <span className="flex flex-col">
            <span className="font-medium">{record.name}</span>
            <span className="text-xs text-[var(--muted)]">{record.email ?? '-'}</span>
          </span>
        )}
        actions={(record) => <Actions record={record} props={props} />}
      />
      <Pagination records={props.records} indexRoute={props.routes.index} />
    </Card>
  );
}
