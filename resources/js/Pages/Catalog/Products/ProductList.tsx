import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogFilters } from '@/Components/Catalog/CatalogFilters';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import type { CrudRoutes, Filters, Option } from '@/Components/Catalog/types';
import type { Paginated } from '@/Types/app';
import type { ProductRecord } from './types';

type Props = {
  records: Paginated<ProductRecord>;
  filters: Filters;
  routes: CrudRoutes;
  categories: Option[];
  canCreate: boolean;
  canEdit: boolean;
  canToggle: boolean;
  onCreate: () => void;
  onView: (record: ProductRecord) => void;
  onEdit: (record: ProductRecord) => void;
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

export function ProductList(props: Props) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[var(--muted)]">Gestiona productos, atributos técnicos e imágenes.</p>
        {props.canCreate && <Button onClick={props.onCreate}>Nuevo producto</Button>}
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
              <span className="font-medium">{record.name}</span>
              <span className="text-xs text-[var(--muted)]">{record.code}</span>
            </span>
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
