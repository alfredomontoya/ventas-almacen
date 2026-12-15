import { SimpleCatalogManager } from '@/Components/Catalog/SimpleCatalogManager';
import { CatalogTabs } from '@/Components/Catalog/CatalogTabs';
import type { Filters, Option, SimpleRecord } from '@/Components/Catalog/types';
import routes from '@/routes/subcategories';
import type { Paginated } from '@/Types/app';

type Props = {
  subcategories: Paginated<SimpleRecord>;
  categories: Option[];
  filters: Filters;
};

export default function SubcategoriesIndex({ subcategories, categories, filters }: Props) {
  return (
    <SimpleCatalogManager
      title="Subcategorías"
      description="Organiza las categorías en subcategorías."
      singular="subcategoría"
      permission="subcategories"
      records={subcategories}
      filters={filters}
      options={{ categories }}
      fields={{ category: true, image: true }}
      routes={routes}
      tabs={<CatalogTabs />}
    />
  );
}
