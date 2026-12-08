import { Head } from '@inertiajs/react';
import { useState } from 'react';
import type { Option } from '@/Components/Catalog/types';
import AppLayout from '@/Components/Layouts/AppLayout';
import type { InventoryFilters, InventoryRecord } from '@/Components/Phase4/types';
import { useCan } from '@/Lib/can';
import type { Paginated } from '@/Types/app';
import { AdjustmentDialog } from './AdjustmentDialog';
import { InventoryList } from './InventoryList';
import { TransferDialog } from './TransferDialog';

type Props = {
  inventory: Paginated<InventoryRecord>;
  filters: InventoryFilters;
  warehouses: Option[];
  products: Option[];
};

export default function InventoryIndex({ inventory, filters, warehouses }: Props) {
  const can = useCan();
  const [adjustItem, setAdjustItem] = useState<InventoryRecord | null>(null);
  const [transferItem, setTransferItem] = useState<InventoryRecord | null>(null);

  return (
    <AppLayout title="Inventario">
      <Head title="Inventario" />
      <InventoryList
        records={inventory}
        filters={filters}
        warehouses={warehouses}
        canAdjust={can('inventory.adjust')}
        canTransfer={can('inventory.transfer')}
        onAdjust={setAdjustItem}
        onTransfer={setTransferItem}
      />
      <AdjustmentDialog item={adjustItem} onClose={() => setAdjustItem(null)} />
      <TransferDialog item={transferItem} warehouses={warehouses} onClose={() => setTransferItem(null)} />
    </AppLayout>
  );
}
