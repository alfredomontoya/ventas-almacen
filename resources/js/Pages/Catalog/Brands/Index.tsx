import { SimpleCatalogManager } from '@/Components/Catalog/SimpleCatalogManager';
import type { Filters, SimpleRecord } from '@/Components/Catalog/types';
import routes from '@/routes/brands';
import type { Paginated } from '@/Types/app';

type Props = {
  brands: Paginated<SimpleRecord>;
  filters: Filters;
};

export default function BrandsIndex({ brands, filters }: Props) {
  return (
    <SimpleCatalogManager
      title="Marcas"
      description="Gestiona las marcas de productos."
      singular="marca"
      permission="brands"
      records={brands}
      filters={filters}
      fields={{ image: true }}
      routes={routes}
    />
  );
}
