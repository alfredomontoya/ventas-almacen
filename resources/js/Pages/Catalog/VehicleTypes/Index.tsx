import { SimpleCatalogManager } from '@/Components/Catalog/SimpleCatalogManager';
import type { Filters, SimpleRecord } from '@/Components/Catalog/types';
import routes from '@/routes/vehicle-types';
import type { Paginated } from '@/Types/app';

type Props = {
  vehicleTypes: Paginated<SimpleRecord>;
  filters: Filters;
};

export default function VehicleTypesIndex({ vehicleTypes, filters }: Props) {
  return (
    <SimpleCatalogManager
      title="Tipos de vehículo"
      description="Configura los vehículos compatibles con cada producto."
      singular="tipo de vehículo"
      permission="vehicle_types"
      records={vehicleTypes}
      filters={filters}
      routes={routes}
    />
  );
}
