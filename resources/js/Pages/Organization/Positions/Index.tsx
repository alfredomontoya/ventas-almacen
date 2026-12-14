import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import { FieldError } from '@/Components/Common/FieldError';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { useCan } from '@/Lib/can';
import type { Paginated } from '@/Types/app';
import positionsRoute from '@/routes/positions';

type Position = {
  id: number;
  name: string;
  description: string | null;
  active: boolean;
  area_id: number;
  area: string | null;
};
type Props = { positions: Paginated<Position>; areas: { id: number; name: string }[] };

const positionColumns: CatalogColumn<Position>[] = [
  { key: 'area', label: 'Área', render: (position) => position.area ?? '-', sortKey: 'area' },
  { key: 'description', label: 'Descripción', render: (position) => position.description ?? '-' },
  {
    key: 'active',
    label: 'Estado',
    render: (position) => (position.active ? 'Activo' : 'Inactivo'),
    sortKey: 'active'
  }
];

export default function PositionsIndex({ positions, areas }: Props) {
  const can = useCan();
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<Position | null>(null);
  const [editing, setEditing] = useState<Position | null>(null);
  const [toggleItem, setToggleItem] = useState<Position | null>(null);
  const form = useForm({ area_id: '', name: '', description: '', active: true });

  const openCreate = () => {
    form.reset();
    form.clearErrors();
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (p: Position) => {
    form.setData({ area_id: String(p.area_id), name: p.name, description: p.description ?? '', active: p.active });
    form.clearErrors();
    setEditing(p);
    setOpen(true);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = { onSuccess: () => setOpen(false) };
    if (editing) form.put(`/positions/${editing.id}`, opts);
    else form.post('/positions', opts);
  };

  return (
    <AppLayout title="Puestos">
      <Head title="Puestos" />
      <Card>
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">Puestos por área.</p>
          {can('positions.create') && <Button onClick={openCreate}>Nuevo puesto</Button>}
        </div>
        <div className="overflow-x-auto">
          <CatalogTable
            caption="Listado de puestos"
            columns={positionColumns}
            rows={positions.data}
            rowKey={(position) => position.id}
            rowHeaderLabel="Nombre"
            rowHeaderSortKey="name"
            indexRoute={positionsRoute.index}
            rowHeader={(position) => position.name}
            actions={(position) => (
              <RowActions>
                <ViewAction subject={position.name} onClick={() => setViewing(position)} />
                {can('positions.edit') && <EditAction subject={position.name} onClick={() => openEdit(position)} />}
                {can('positions.toggle') && (
                  <ToggleAction
                    subject={position.name}
                    active={position.active}
                    onClick={() => setToggleItem(position)}
                  />
                )}
              </RowActions>
            )}
          />
        </div>
        <Pagination records={positions} indexRoute={positionsRoute.index} />
      </Card>

      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : 'Detalle de puesto'}
        fields={
          viewing
            ? [
                { label: 'Nombre', value: viewing.name },
                { label: 'Área', value: viewing.area },
                { label: 'Descripción', value: viewing.description },
                { label: 'Estado', value: viewing.active ? 'Activo' : 'Inactivo' }
              ]
            : []
        }
      />

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar puesto' : 'Nuevo puesto'}>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor="pos-area">Área</Label>
            <Select
              id="pos-area"
              value={form.data.area_id}
              onChange={(e) => form.setData('area_id', e.target.value)}
              aria-invalid={!!form.errors.area_id}
              aria-describedby={form.errors.area_id ? 'pos-area-err' : undefined}
            >
              <option value="">Seleccione</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </Select>
            <FieldError id="pos-area-err" message={form.errors.area_id} />
          </div>
          <div>
            <Label htmlFor="pos-name">Nombre</Label>
            <Input
              id="pos-name"
              value={form.data.name}
              onChange={(e) => form.setData('name', e.target.value)}
              aria-invalid={!!form.errors.name}
              aria-describedby={form.errors.name ? 'pos-name-err' : undefined}
            />
            <FieldError id="pos-name-err" message={form.errors.name} />
          </div>
          <div>
            <Label htmlFor="pos-desc">Descripción</Label>
            <Input
              id="pos-desc"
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
            Activo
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
          toggleItem && router.patch(`/positions/${toggleItem.id}/toggle`, {}, { onFinish: () => setToggleItem(null) })
        }
      />
    </AppLayout>
  );
}
