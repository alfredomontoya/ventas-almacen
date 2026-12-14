import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import { FieldError } from '@/Components/Common/FieldError';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { useCan } from '@/Lib/can';
import type { Paginated } from '@/Types/app';
import areasRoute from '@/routes/areas';

type Area = { id: number; name: string; description: string | null; active: boolean };
type Props = { areas: Paginated<Area> };

const areaColumns: CatalogColumn<Area>[] = [
  { key: 'description', label: 'Descripción', render: (area) => area.description ?? '-', sortKey: 'description' },
  {
    key: 'active',
    label: 'Estado',
    render: (area) => (area.active ? 'Activa' : 'Inactiva'),
    sortKey: 'active'
  }
];

export default function AreasIndex({ areas }: Props) {
  const can = useCan();
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<Area | null>(null);
  const [editing, setEditing] = useState<Area | null>(null);
  const [toggleItem, setToggleItem] = useState<Area | null>(null);
  const form = useForm({ name: '', description: '', active: true });

  const openCreate = () => {
    form.reset();
    form.clearErrors();
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (area: Area) => {
    form.setData({ name: area.name, description: area.description ?? '', active: area.active });
    form.clearErrors();
    setEditing(area);
    setOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = { onSuccess: () => setOpen(false) };
    if (editing) form.put(`/areas/${editing.id}`, opts);
    else form.post('/areas', opts);
  };

  return (
    <AppLayout title="Áreas">
      <Head title="Áreas" />
      <Card>
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">Gestión de áreas organizacionales.</p>
          {can('areas.create') && <Button onClick={openCreate}>Nueva área</Button>}
        </div>
        <div className="overflow-x-auto">
          <CatalogTable
            caption="Listado de áreas"
            columns={areaColumns}
            rows={areas.data}
            rowKey={(area) => area.id}
            rowHeaderLabel="Nombre"
            rowHeaderSortKey="name"
            indexRoute={areasRoute.index}
            rowHeader={(area) => area.name}
            actions={(area) => (
              <RowActions>
                <ViewAction subject={area.name} onClick={() => setViewing(area)} />
                {can('areas.edit') && <EditAction subject={area.name} onClick={() => openEdit(area)} />}
                {can('areas.toggle') && (
                  <ToggleAction subject={area.name} active={area.active} onClick={() => setToggleItem(area)} />
                )}
              </RowActions>
            )}
          />
        </div>
        <Pagination records={areas} indexRoute={areasRoute.index} />
      </Card>

      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : 'Detalle de área'}
        fields={
          viewing
            ? [
                { label: 'Nombre', value: viewing.name },
                { label: 'Descripción', value: viewing.description },
                { label: 'Estado', value: viewing.active ? 'Activa' : 'Inactiva' }
              ]
            : []
        }
      />

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar área' : 'Nueva área'}>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor="area-name">Nombre</Label>
            <Input
              id="area-name"
              value={form.data.name}
              onChange={(e) => form.setData('name', e.target.value)}
              aria-invalid={!!form.errors.name}
              aria-describedby={form.errors.name ? 'area-name-err' : undefined}
              required
            />
            <FieldError id="area-name-err" message={form.errors.name} />
          </div>
          <div>
            <Label htmlFor="area-desc">Descripción</Label>
            <Input
              id="area-desc"
              value={form.data.description}
              onChange={(e) => form.setData('description', e.target.value)}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.data.active}
              onChange={(e) => form.setData('active', e.target.checked)}
            />{' '}
            Activa
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={form.processing}>
              Guardar
            </Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={!!toggleItem}
        onClose={() => setToggleItem(null)}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${toggleItem?.name}"?`}
        onConfirm={() =>
          toggleItem && router.patch(`/areas/${toggleItem.id}/toggle`, {}, { onFinish: () => setToggleItem(null) })
        }
      />
    </AppLayout>
  );
}
