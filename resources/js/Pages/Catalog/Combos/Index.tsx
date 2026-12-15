import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import AppLayout from '@/Components/Layouts/AppLayout';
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

function money(value: string): string {
  return `Bs ${Number(value).toFixed(2)}`;
}

export default function CombosIndex({ combos, products, filters }: Props) {
  const can = useCan();
  const [viewing, setViewing] = useState<ComboRecord | null>(null);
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
        onView={setViewing}
        onEdit={(record) => {
          setEditing(record);
          setOpen(true);
        }}
        onToggle={setToggleItem}
      />
      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : 'Detalle del combo'}
        fields={
          viewing
            ? [
                { label: 'Nombre', value: viewing.name },
                { label: 'Descripción', value: viewing.description },
                { label: 'Componentes', value: viewing.items.length },
                { label: 'Precio referencia', value: money(viewing.reference_total) },
                { label: 'Precio combo', value: money(viewing.price) },
                { label: 'Ahorro', value: money(viewing.discount) },
                { label: 'Estado', value: viewing.active ? 'Activo' : 'Inactivo' }
              ]
            : []
        }
      >
        {viewing && viewing.items.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">Productos incluidos</p>
            <ul className="mt-2 space-y-1 text-sm">
              {viewing.items.map((item) => (
                <li key={item.id}>
                  {item.quantity} × {item.name} ({money(item.unit_price)})
                </li>
              ))}
            </ul>
          </div>
        )}
      </DetailDialog>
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
