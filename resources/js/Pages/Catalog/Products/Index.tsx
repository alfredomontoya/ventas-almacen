import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { CatalogTabs } from '@/Components/Catalog/CatalogTabs';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import AppLayout from '@/Components/Layouts/AppLayout';
import { useCan } from '@/Lib/can';
import type { Filters } from '@/Components/Catalog/types';
import routes from '@/routes/products';
import type { Paginated } from '@/Types/app';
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

export default function ProductsIndex(props: Props) {
  const can = useCan();
  const [toggleItem, setToggleItem] = useState<ProductRecord | null>(null);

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
        onToggle={setToggleItem}
      />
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
