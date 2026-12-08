import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogFilters } from './CatalogFilters';
import { CatalogTable, type CatalogColumn } from './CatalogTable';
import type { SimpleFields, SimpleRecord } from './types';
import type { Paginated } from '@/Types/app';
import type { Filters, CrudRoutes, Option } from './types';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  description: string;
  records: Paginated<SimpleRecord>;
  filters: Filters;
  fields: SimpleFields;
  options?: { categories?: Option[] };
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  routes: CrudRoutes;
  onCreate: () => void;
  onView: (record: SimpleRecord) => void;
  onEdit: (record: SimpleRecord) => void;
  onToggle: (record: SimpleRecord) => void;
  extraActions?: (record: SimpleRecord) => ReactNode;
};

function buildColumns(fields: SimpleFields): CatalogColumn<SimpleRecord>[] {
  const columns: CatalogColumn<SimpleRecord>[] = [
    {
      key: 'description',
      label: 'Descripción',
      render: (record) => record.description ?? '-',
      sortKey: 'description'
    }
  ];

  if (fields.category) {
    columns.push({
      key: 'category',
      label: 'Categoría',
      render: (record) => record.category_name ?? '-',
      sortKey: 'category'
    });
  }
  if (fields.price) {
    columns.push({
      key: 'price',
      label: 'Precio (Bs)',
      render: (record) => record.price ?? '-',
      sortKey: 'price'
    });
  }
  if (fields.duration) {
    columns.push({
      key: 'duration',
      label: 'Duración',
      render: (record) => (record.duration_minutes ? `${record.duration_minutes} min` : '-'),
      sortKey: 'duration'
    });
  }

  columns.push({
    key: 'active',
    label: 'Estado',
    render: (record) => (record.active ? 'Activo' : 'Inactivo'),
    sortKey: 'active'
  });

  return columns;
}

function RowHeader({ record }: { record: SimpleRecord }) {
  return (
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
  );
}

export function SimpleCatalogList(props: Props) {
  const { records, filters, fields, routes } = props;

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted)]">{props.description}</p>
        {props.canCreate && <Button onClick={props.onCreate}>Nuevo</Button>}
      </div>
      <CatalogFilters filters={filters} indexRoute={routes.index} categories={props.options?.categories} />
      <CatalogTable
        caption={props.title}
        columns={buildColumns(fields)}
        rows={records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Nombre"
        rowHeaderSortKey="name"
        rowHeader={(record) => <RowHeader record={record} />}
        indexRoute={routes.index}
        actions={(record) => (
          <RowActions>
            <ViewAction subject={record.name} onClick={() => props.onView(record)} />
            {props.canEdit && <EditAction subject={record.name} onClick={() => props.onEdit(record)} />}
            {props.canToggle && (
              <ToggleAction subject={record.name} active={record.active} onClick={() => props.onToggle(record)} />
            )}
            {props.extraActions?.(record)}
          </RowActions>
        )}
      />
      <Pagination records={records} indexRoute={routes.index} />
    </Card>
  );
}
