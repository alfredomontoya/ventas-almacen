import { SimpleCatalogManager } from '@/Components/Catalog/SimpleCatalogManager';
import type { Filters, SimpleRecord } from '@/Components/Catalog/types';
import routes from '@/routes/services';
import type { Paginated } from '@/Types/app';

type Props = {
  services: Paginated<SimpleRecord>;
  filters: Filters;
};

export default function ServicesIndex({ services, filters }: Props) {
  return (
    <SimpleCatalogManager
      title="Servicios"
      description="Gestiona los servicios automotrices ofrecidos."
      singular="servicio"
      permission="services"
      records={services}
      filters={filters}
      fields={{ price: true, duration: true, featured: true }}
      routes={routes}
    />
  );
}
