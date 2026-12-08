import { Head } from '@inertiajs/react';
import type { Option } from '@/Components/Catalog/types';
import { Pagination } from '@/Components/Common/Pagination';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ListHeader } from '@/Components/Phase4/ListHeader';
import type { KardexFilters, MovementRecord } from '@/Components/Phase4/types';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';
import kardex from '@/routes/kardex';
import { KardexFilterBar } from './KardexFilterBar';
import { KardexTable } from './KardexTable';

type Props = {
  movements: Paginated<MovementRecord>;
  filters: KardexFilters;
  products: Option[];
  warehouses: Option[];
};

export default function KardexIndex({ movements, filters, products, warehouses }: Props) {
  return (
    <AppLayout title="Kardex">
      <Head title="Kardex" />
      <Card>
        <ListHeader description="Historial de movimientos por producto y almacén." />
        <KardexFilterBar filters={filters} products={products} warehouses={warehouses} />
        <KardexTable movements={movements.data} />
        <Pagination records={movements} indexRoute={kardex.index} />
      </Card>
    </AppLayout>
  );
}
