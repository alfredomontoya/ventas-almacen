import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters } from '@/Components/Catalog/types';
import type { Paginated } from '@/Types/app';
import type { ComboRecord } from './types';

type Props = {
  records: Paginated<ComboRecord>;
  filters: Filters;
  routes: CrudRoutes;
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onCreate: () => void;
  onView: (record: ComboRecord) => void;
  onEdit: (record: ComboRecord) => void;
  onToggle: (record: ComboRecord) => void;
};

const columns: CatalogColumn<ComboRecord>[] = [
  { key: 'description', label: 'Descripción', render: (record) => record.description ?? '-' },
  { key: 'items', label: 'Componentes', render: (record) => record.items.length },
  { key: 'reference', label: 'Referencia (Bs)', render: (record) => record.reference_total },
  { key: 'price', label: 'Precio (Bs)', render: (record) => record.price, sortKey: 'price' },
  { key: 'discount', label: 'Ahorro (Bs)', render: (record) => record.discount },
  {
    key: 'active',
    label: 'Estado',
    render: (record) => (record.active ? 'Activo' : 'Inactivo'),
    sortKey: 'active'
  }
];

export function ComboList(props: Props) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted)]">Paquetes de productos con precio y ahorro calculados.</p>
        {props.canCreate && <Button onClick={props.onCreate}>Nuevo combo</Button>}
      </div>
      <CatalogFilters filters={props.filters} indexRoute={props.routes.index} />
      <CatalogTable
        caption="Listado de combos"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Combo"
        rowHeaderSortKey="name"
        indexRoute={props.routes.index}
        rowHeader={(record) => (
          <span className="flex items-center gap-2">
            {record.image_url && (
              <img
                src={record.image_url}
                alt=""
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 rounded border border-[var(--border)] object-cover"
              />
            )}
            {record.name}
          </span>
        )}
        actions={(record) => (
          <RowActions>
            <ViewAction subject={record.name} onClick={() => props.onView(record)} />
            {props.canEdit && <EditAction subject={record.name} onClick={() => props.onEdit(record)} />}
            {props.canToggle && (
              <ToggleAction subject={record.name} active={record.active} onClick={() => props.onToggle(record)} />
            )}
          </RowActions>
        )}
      />
      <Pagination records={props.records} indexRoute={props.routes.index} />
    </Card>
  );
}
