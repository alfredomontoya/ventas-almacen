import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Dialog } from '@/Components/Common/Dialog';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { useCan } from '@/Lib/can';
import type { Filters } from '@/Components/Catalog/types';
import routes from '@/routes/combos';
import type { Paginated } from '@/Types/app';
import { ComboForm } from './ComboForm';
import { ComboList } from './ComboList';
import type { ComboProductOption, ComboRecord } from './types';

type Props = {
  combos: Paginated<ComboRecord>;
  products: ComboProductOption[];
  filters: Filters;
};

export default function CombosIndex({ combos, products, filters }: Props) {
  const can = useCan();
  const [editing, setEditing] = useState<ComboRecord | null>(null);
  const [open, setOpen] = useState(false);
  const [toggleItem, setToggleItem] = useState<ComboRecord | null>(null);

  return (
    <AppLayout title="Combos">
      <Head title="Combos" />
      <ComboList
        records={combos}
        filters={filters}
        routes={routes}
        canCreate={can('combos.create')}
        canEdit={can('combos.edit')}
        canToggle={can('combos.toggle')}
        onCreate={() => {
          setEditing(null);
          setOpen(true);
        }}
        onEdit={(record) => {
          setEditing(record);
          setOpen(true);
        }}
        onToggle={setToggleItem}
      />
      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar combo' : 'Nuevo combo'}>
        {open && (
          <ComboForm
            key={editing?.id ?? 'new'}
            record={editing}
            products={products}
            onSuccess={() => setOpen(false)}
            onCancel={() => setOpen(false)}
          />
        )}
      </Dialog>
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
