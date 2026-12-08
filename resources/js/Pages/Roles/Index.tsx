import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Dialog } from '@/Components/Common/Dialog';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { FieldError } from '@/Components/Common/FieldError';
import { useCan } from '@/Lib/can';

type Role = { id: number; name: string; permissions_count: number; users_count: number; permissions: string[] };
type Props = { roles: Role[]; permissionGroups: Record<string, string[]> };

export default function RolesIndex({ roles, permissionGroups }: Props) {
  const can = useCan();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Role | null>(null);
  const [deleting, setDeleting] = useState<Role | null>(null);
  const form = useForm<{ name: string; permissions: string[] }>({ name: '', permissions: [] });

  const openCreate = () => {
    form.setData({ name: '', permissions: [] });
    form.clearErrors();
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (r: Role) => {
    form.setData({ name: r.name, permissions: r.permissions });
    form.clearErrors();
    setEditing(r);
    setOpen(true);
  };
  const togglePerm = (p: string) =>
    form.setData(
      'permissions',
      form.data.permissions.includes(p) ? form.data.permissions.filter((x) => x !== p) : [...form.data.permissions, p]
    );
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = { onSuccess: () => setOpen(false) };
    if (editing) form.put(`/roles/${editing.id}`, opts);
    else form.post('/roles', opts);
  };

  return (
    <AppLayout title="Roles y permisos">
      <Head title="Roles" />
      <Card>
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">Administra roles y permisos.</p>
          {can('roles.create') && <Button onClick={openCreate}>Nuevo rol</Button>}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="p-2">Rol</th>
                <th className="p-2">Permisos</th>
                <th className="p-2">Usuarios</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.id} className="border-b border-[var(--border)]">
                  <td className="p-2">{r.name}</td>
                  <td className="p-2">{r.permissions_count}</td>
                  <td className="p-2">{r.users_count}</td>
                  <td className="flex gap-2 p-2">
                    {can('roles.edit') && (
                      <Button variant="ghost" onClick={() => openEdit(r)}>
                        Editar
                      </Button>
                    )}
                    {can('roles.delete') && r.name !== 'Superadministrador' && (
                      <Button variant="danger" onClick={() => setDeleting(r)}>
                        Eliminar
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar rol' : 'Nuevo rol'}>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor="role-name">Nombre</Label>
            <Input
              id="role-name"
              value={form.data.name}
              onChange={(e) => form.setData('name', e.target.value)}
              aria-invalid={!!form.errors.name}
              aria-describedby={form.errors.name ? 'role-name-err' : undefined}
            />
            <FieldError id="role-name-err" message={form.errors.name} />
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Permisos</legend>
            <FieldError id="role-perms-err" message={form.errors.permissions} />
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(permissionGroups).map(([module, actions]) => (
                <div key={module} className="rounded border border-[var(--border)] p-3">
                  <p className="mb-2 font-medium capitalize">{module}</p>
                  {actions.map((action) => {
                    const p = `${module}.${action}`;
                    return (
                      <label key={p} className="flex gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={form.data.permissions.includes(p)}
                          onChange={() => togglePerm(p)}
                        />
                        {action}
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
          </fieldset>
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
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Eliminar rol"
        message={`¿Eliminar el rol "${deleting?.name}"?`}
        onConfirm={() => deleting && router.delete(`/roles/${deleting.id}`, { onFinish: () => setDeleting(null) })}
      />
    </AppLayout>
  );
}
