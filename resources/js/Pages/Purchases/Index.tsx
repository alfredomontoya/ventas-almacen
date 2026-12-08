import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import type { Option } from '@/Components/Catalog/types';
import AppLayout from '@/Components/Layouts/AppLayout';
import type { ProductOption, PurchaseEditRecord, PurchaseFilters, PurchaseRecord } from '@/Components/Phase4/types';
import { useCan } from '@/Lib/can';
import purchaseRoutes from '@/routes/purchases';
import type { Paginated } from '@/Types/app';
import { PurchaseDialogs } from './PurchaseDialogs';
import { PurchaseList } from './PurchaseList';

type Props = {
  purchases: Paginated<PurchaseRecord>;
  filters: PurchaseFilters;
  suppliers: Option[];
  warehouses: Option[];
  products: ProductOption[];
};

function usePurchaseDialogs() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PurchaseEditRecord | null>(null);
  const [confirmItem, setConfirmItem] = useState<PurchaseRecord | null>(null);

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (record: PurchaseRecord) => {
    setEditing(record);
    setOpen(true);
  };
  const close = () => setOpen(false);
  const closeConfirm = () => setConfirmItem(null);
  const confirm = () => {
    if (!confirmItem) return;
    router.patch(purchaseRoutes.confirm(confirmItem.id), {}, { preserveScroll: true, onFinish: closeConfirm });
  };

  return { open, editing, confirmItem, openCreate, openEdit, close, closeConfirm, confirm, setConfirmItem };
}

export default function PurchasesIndex({ purchases, filters, suppliers, warehouses, products }: Props) {
  const can = useCan();
  const dialogs = usePurchaseDialogs();

  return (
    <AppLayout title="Compras">
      <Head title="Compras" />
      <PurchaseList
        records={purchases}
        filters={filters}
        suppliers={suppliers}
        canCreate={can('purchases.create')}
        canEdit={can('purchases.edit')}
        canConfirm={can('purchases.confirm')}
        onCreate={dialogs.openCreate}
        onEdit={dialogs.openEdit}
        onConfirm={dialogs.setConfirmItem}
      />
      <PurchaseDialogs
        open={dialogs.open}
        editing={dialogs.editing}
        confirmItem={dialogs.confirmItem}
        suppliers={suppliers}
        warehouses={warehouses}
        products={products}
        onClose={dialogs.close}
        onConfirm={dialogs.confirm}
        onCloseConfirm={dialogs.closeConfirm}
      />
    </AppLayout>
  );
}
