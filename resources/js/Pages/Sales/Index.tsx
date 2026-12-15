import { Head } from '@inertiajs/react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { SalesTabs } from './SalesTabs';
import { useCan } from '@/Lib/can';
import { SalesList } from './SalesList';
import type { SaleFilters, SaleRecord } from './types';
import type { Paginated } from '@/Types/app';

type Props = {
  sales: Paginated<SaleRecord>;
  filters: SaleFilters;
};

export default function SalesIndex({ sales, filters }: Props) {
  const can = useCan();

  return (
    <AppLayout title="Ventas">
      <Head title="Ventas" />
      <SalesTabs />
      <SalesList records={sales} filters={filters} canCreate={can('sales.create')} />
    </AppLayout>
  );
}
