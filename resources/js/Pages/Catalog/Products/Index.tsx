import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import { CatalogTabs } from '@/Components/Catalog/CatalogTabs';
import { useCan } from '@/Lib/can';
import type { Filters } from '@/Components/Catalog/types';
import routes from '@/routes/products';
import type { Paginated } from '@/Types/app';
import { ProductForm } from './ProductForm';
import { ProductList } from './ProductList';
import type { ProductOptions, ProductRecord } from './types';

type Props = {
  products: Paginated<ProductRecord>;
  filters: Filters;
  categories: ProductOptions['categories'];
  subcategories: ProductOptions['subcategories'];
  brands: ProductOptions['brands'];
  vehicleTypes: ProductOptions['vehicleTypes'];
};

function money(value: string | null): string | null {
  return value === null || value === '' ? null : `Bs ${Number(value).toFixed(2)}`;
}

export default function ProductsIndex(props: Props) {
  const can = useCan();
  const [viewing, setViewing] = useState<ProductRecord | null>(null);
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [open, setOpen] = useState(false);
  const [toggleItem, setToggleItem] = useState<ProductRecord | null>(null);
  const options = {
    categories: props.categories,
    subcategories: props.subcategories,
    brands: props.brands,
    vehicleTypes: props.vehicleTypes
  };

  return (
    <AppLayout title="Productos">
      <Head title="Productos" />
      <CatalogTabs />
      <ProductList
        records={props.products}
        filters={props.filters}
        routes={routes}
        categories={props.categories}
        canCreate={can('products.create')}
        canEdit={can('products.edit')}
        canToggle={can('products.toggle')}
        onCreate={() => {
          setEditing(null);
          setOpen(true);
        }}
        onView={setViewing}
        onEdit={(record) => {
          setEditing(record);
          setOpen(true);
        }}
        onToggle={setToggleItem}
      />
      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : 'Detalle del producto'}
        fields={
          viewing
            ? [
                { label: 'Código', value: viewing.code },
                { label: 'SKU', value: viewing.sku },
                { label: 'Código de barras', value: viewing.barcode },
                { label: 'Categoría', value: viewing.category_name },
                { label: 'Marca', value: viewing.brand_name },
                { label: 'Modelo', value: viewing.model },
                { label: 'Medida', value: viewing.measure },
                { label: 'Unidad', value: viewing.unit },
                { label: 'Precio compra', value: money(viewing.purchase_price) },
                { label: 'Precio venta', value: money(viewing.sale_price) },
                { label: 'Stock mínimo', value: viewing.minimum_stock },
                { label: 'Vehículos', value: viewing.vehicle_types.join(', ') || null },
                { label: 'Destacado', value: viewing.featured ? 'Sí' : 'No' },
                { label: 'Estado', value: viewing.active ? 'Activo' : 'Inactivo' },
                { label: 'Descripción', value: viewing.description }
              ]
            : []
        }
      />
      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar producto' : 'Nuevo producto'}>
        {open && (
          <ProductForm
            key={editing?.id ?? 'new'}
            record={editing}
            options={options}
            onSuccess={() => setOpen(false)}
            onCancel={() => setOpen(false)}
          />
        )}
      </Dialog>
      <ConfirmDialog
        open={toggleItem !== null}
        onClose={() => setToggleItem(null)}
        onConfirm={() => {
          if (toggleItem) {
            router.patch(routes.toggle(toggleItem.id), {}, { onFinish: () => setToggleItem(null) });
          }
        }}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${toggleItem?.name ?? ''}"?`}
      />
    </AppLayout>
  );
}
