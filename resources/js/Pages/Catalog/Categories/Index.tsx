import { SimpleCatalogManager } from '@/Components/Catalog/SimpleCatalogManager';
import { CatalogTabs } from '@/Components/Catalog/CatalogTabs';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { useCan } from '@/Lib/can';
import type { Filters, SimpleRecord } from '@/Components/Catalog/types';
import categories from '@/routes/categories';
import products from '@/routes/products';
import subcategories from '@/routes/subcategories';
import type { Paginated } from '@/Types/app';

type Props = {
  categories: Paginated<SimpleRecord>;
  filters: Filters;
};

export default function CategoriesIndex({ categories: records, filters }: Props) {
  const can = useCan();

  return (
    <SimpleCatalogManager
      title="Categorías"
      description="Gestiona las categorías del catálogo."
      singular="categoría"
      permission="categories"
      records={records}
      filters={filters}
      fields={{ image: true }}
      routes={categories}
      tabs={<CatalogTabs />}
      extraActions={(record) => (
        <>
          {can('subcategories.view') && (
            <ActionLink href={subcategories.index({ query: { category_id: record.id } })}>Subcategorías</ActionLink>
          )}
          {can('products.view') && (
            <ActionLink href={products.index({ query: { category_id: record.id } })}>Productos</ActionLink>
          )}
        </>
      )}
    />
  );
}
