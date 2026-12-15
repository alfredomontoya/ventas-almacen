import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog, type DetailField } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import { useCan } from '@/Lib/can';
import { SimpleCatalogForm } from './SimpleCatalogForm';
import { SimpleCatalogList } from './SimpleCatalogList';
import type { SimpleCatalogProps, SimpleFields, SimpleRecord } from './types';

function detailFields(record: SimpleRecord, fields: SimpleFields): DetailField[] {
  const result: DetailField[] = [{ label: 'Nombre', value: record.name }];

  if (fields.category) {
    result.push({ label: 'Categoría', value: record.category_name });
  }

  result.push({ label: 'Descripción', value: record.description });

  if (fields.price) {
    result.push({ label: 'Precio', value: record.price ? `Bs ${Number(record.price).toFixed(2)}` : null });
  }

  if (fields.duration) {
    result.push({ label: 'Duración', value: record.duration_minutes ? `${record.duration_minutes} min` : null });
  }

  if (fields.featured) {
    result.push({ label: 'Destacado', value: record.featured ? 'Sí' : 'No' });
  }

  result.push({ label: 'Estado', value: record.active ? 'Activo' : 'Inactivo' });

  return result;
}

export function SimpleCatalogManager(props: SimpleCatalogProps) {
  const can = useCan();
  const [viewing, setViewing] = useState<SimpleRecord | null>(null);
  const [editing, setEditing] = useState<SimpleRecord | null>(null);
  const [open, setOpen] = useState(false);
  const [toggleItem, setToggleItem] = useState<SimpleRecord | null>(null);
  const fields = props.fields ?? {};

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (record: SimpleRecord) => {
    setEditing(record);
    setOpen(true);
  };
  const confirmToggle = () => {
    if (toggleItem) {
      router.patch(props.routes.toggle(toggleItem.id), {}, { onFinish: () => setToggleItem(null) });
    }
  };

  return (
    <AppLayout title={props.title}>
      <Head title={props.title} />
      {props.tabs}
      <SimpleCatalogList
        {...props}
        fields={fields}
        canCreate={can(`${props.permission}.create`)}
        canEdit={can(`${props.permission}.edit`)}
        canToggle={can(`${props.permission}.toggle`)}
        onCreate={openCreate}
        onView={setViewing}
        onEdit={openEdit}
        onToggle={setToggleItem}
        extraActions={props.extraActions}
      />
      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : `Detalle de ${props.singular}`}
        fields={viewing ? detailFields(viewing, fields) : []}
      />
      <Dialog open={open} onClose={() => setOpen(false)} title={`${editing ? 'Editar' : 'Nuevo'} ${props.singular}`}>
        {open && (
          <SimpleCatalogForm
            key={editing?.id ?? 'new'}
            record={editing}
            fields={fields}
            options={props.options?.categories ?? []}
            routes={props.routes}
            onSuccess={() => setOpen(false)}
            onCancel={() => setOpen(false)}
          />
        )}
      </Dialog>
      <ConfirmDialog
        open={toggleItem !== null}
        onClose={() => setToggleItem(null)}
        onConfirm={confirmToggle}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${toggleItem?.name ?? ''}"?`}
      />
    </AppLayout>
  );
}
