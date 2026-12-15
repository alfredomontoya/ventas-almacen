import { Link } from '@inertiajs/react';
import { Eye, Pencil, Plus } from 'lucide-react';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Pagination } from '@/Components/Common/Pagination';
import { RowActions, ToggleAction } from '@/Components/Common/RowActions';
import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters, Option } from '@/Components/Catalog/types';
import type { RouteQueryOptions } from '@/wayfinder';
import type { Paginated } from '@/Types/app';
import type { ProductRecord } from './types';

type Props = {
  records: Paginated<ProductRecord>;
  filters: Filters;
  routes: CrudRoutes & {
    create: (options?: RouteQueryOptions) => { url: string };
    show: (id: number, options?: RouteQueryOptions) => { url: string };
    edit: (id: number, options?: RouteQueryOptions) => { url: string };
  };
  categories: Option[];
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onToggle: (record: ProductRecord) => void;
};

const columns: CatalogColumn<ProductRecord>[] = [
  { key: 'sku', label: 'SKU', render: (record) => record.sku, sortKey: 'sku' },
  { key: 'category', label: 'Categoría', render: (record) => record.category_name, sortKey: 'category' },
  { key: 'measure', label: 'Medida', render: (record) => record.measure ?? '-' },
  { key: 'price', label: 'Precio (Bs)', render: (record) => record.sale_price, sortKey: 'sale_price' },
  { key: 'stock', label: 'Stock mín.', render: (record) => record.minimum_stock, sortKey: 'minimum_stock' },
  { key: 'vehicles', label: 'Vehículos', render: (record) => record.vehicle_types.join(', ') || '-' },
  { key: 'active', label: 'Estado', render: (record) => (record.active ? 'Activo' : 'Inactivo'), sortKey: 'active' }
];

const actionClass =
  'inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--panel-alt)] p-2 text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)]';

export function ProductList(props: Props) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted)]">Gestiona productos, atributos técnicos e imágenes.</p>
        {props.canCreate && (
          <Link href={props.routes.create({ mergeQuery: {} }).url}>
            <Button type="button">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Nuevo producto
            </Button>
          </Link>
        )}
      </div>
      <CatalogFilters filters={props.filters} indexRoute={props.routes.index} categories={props.categories} />
      <CatalogTable
        caption="Listado de productos"
        columns={columns}
        rows={props.records.data}
        rowKey={(record) => record.id}
        rowHeaderLabel="Producto"
        rowHeaderSortKey="name"
        indexRoute={props.routes.index}
        rowHeader={(record) => (
          <span className="flex items-center gap-2">
            {record.primary_image_url && (
              <img
                src={record.primary_image_url}
                alt=""
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 rounded border border-[var(--border)] object-cover"
              />
            )}
            <span className="flex flex-col">
              <Link
                href={props.routes.show(record.id, { mergeQuery: {} }).url}
                className="font-medium text-[var(--text)] hover:underline"
              >
                {record.name}
              </Link>
              <span className="text-xs text-[var(--muted)]">{record.code}</span>
            </span>
          </span>
        )}
        actions={(record) => (
          <RowActions>
            <Link
              href={props.routes.show(record.id, { mergeQuery: {} }).url}
              className={actionClass}
              aria-label={`Ver ${record.name}`}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </Link>
            {props.canEdit && (
              <Link
                href={props.routes.edit(record.id, { mergeQuery: {} }).url}
                className={actionClass}
                aria-label={`Editar ${record.name}`}
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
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
