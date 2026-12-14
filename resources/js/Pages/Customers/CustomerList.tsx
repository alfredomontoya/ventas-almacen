import { Badge } from '@/Components/Phase4/Badge';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import type { CustomerRecord } from '@/Components/Phase4/types';
import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';

type Props = {
  records: Paginated<CustomerRecord>;
  filters: Filters;
  routes: CrudRoutes;
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onCreate: () => void;
  onView: (record: CustomerRecord) => void;
  onEdit: (record: CustomerRecord) => void;
  onToggle: (record: CustomerRecord) => void;
};

const columns: CatalogColumn<CustomerRecord>[] = [
  {
    key: 'document',
    label: 'Documento',
    render: (record) => [record.document_type, record.document_number].filter(Boolean).join(' ') || '-',
    sortKey: 'document'
  },
  { key: 'nit', label: 'NIT', render: (record) => record.nit ?? '-', sortKey: 'nit' },
  { key: 'phone', label: 'Teléfono', render: (record) => record.phone ?? '-', sortKey: 'phone' },
  {
    key: 'active',
    label: 'Estado',
    render: (record) => <Badge tone={record.active ? 'ok' : 'muted'}>{record.active ? 'Activo' : 'Inactivo'}</Badge>,
    sortKey: 'active'
  }
];

function RowHeader({ record }: { record: CustomerRecord }) {
  return (
    <span className="flex items-center gap-2">
      {record.photo_url && (
        <img
          src={record.photo_url}
          alt=""
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          className="h-8 w-8 rounded border border-[var(--border)] object-cover"
        />
      )}
      <span className="flex flex-col">
        <span className="font-medium">{record.name}</span>
        <span className="text-xs text-[var(--muted)]">{record.business_name ?? record.email ?? '-'}</span>
      </span>
    </span>
  );
}

function Actions({ record, props }: { record: CustomerRecord; props: Props }) {
  return (
    <RowActions>
      <ViewAction subject={record.name} onClick={() => props.onView(record)} />
      {props.canEdit && <EditAction subject={record.name} onClick={() => props.onEdit(record)} />}
      {props.canToggle && (
        <ToggleAction subject={record.name} active={record.active} onClick={() => props.onToggle(record)} />
      )}
    </RowActions>
  );
}

export function CustomerList(props: Props) {
  return (
    <Card>
      <ListHeader
        description="Gestiona los datos de contacto de los clientes."
        action={props.canCreate ? <Button onClick={props.onCreate}>Nuevo cliente</Button> : undefined}
      />
      <CatalogFilters filters={props.filters} indexRoute={props.routes.index} />
      <CatalogTable
        caption="Listado de clientes"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Cliente"
        rowHeaderSortKey="name"
        indexRoute={props.routes.index}
        rowHeader={(record) => <RowHeader record={record} />}
        actions={(record) => <Actions record={record} props={props} />}
      />
      <Pagination records={props.records} indexRoute={props.routes.index} />
    </Card>
  );
}
