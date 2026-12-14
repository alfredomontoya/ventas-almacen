import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import { Button } from '@/Components/ui/Button';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import { Pagination } from '@/Components/Common/Pagination';
import { EditAction, RowActions, ToggleAction, ViewAction } from '@/Components/Common/RowActions';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { useCan } from '@/Lib/can';
import type { Paginated } from '@/Types/app';
import usersRoute from '@/routes/users';
import { UserForm } from './UserForm';
import { emptyForm } from './types';
import type { PayloadValue, UserRow } from './types';

type Props = {
  users: Paginated<UserRow>;
  roles: string[];
  employees: { id: number; name: string }[];
};

const userColumns: CatalogColumn<UserRow>[] = [
  { key: 'username', label: 'Usuario', render: (user) => user.username, sortKey: 'username' },
  { key: 'role', label: 'Rol', render: (user) => user.role ?? '-' },
  { key: 'employee', label: 'Empleado', render: (user) => user.employee ?? '-' },
  {
    key: 'active',
    label: 'Estado',
    render: (user) => (user.active ? 'Activo' : 'Inactivo'),
    sortKey: 'active'
  }
];

export default function UsersIndex({ users, roles, employees }: Props) {
  const can = useCan();
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<UserRow | null>(null);
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [toggleItem, setToggleItem] = useState<UserRow | null>(null);
  const [withEmployee, setWithEmployee] = useState(false);
  const form = useForm(emptyForm());

  const openCreate = () => {
    form.setData(emptyForm());
    form.clearErrors();
    setEditing(null);
    setWithEmployee(false);
    setOpen(true);
  };

  const openEdit = (user: UserRow) => {
    const data = emptyForm();
    data.name = user.name;
    data.username = user.username;
    data.email = user.email;
    data.role = user.role ?? '';
    data.active = user.active;
    data.employee_id = user.employee_id ? String(user.employee_id) : '';
    form.setData(data);
    form.clearErrors();
    setEditing(user);
    setWithEmployee(false);
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const data: Record<string, PayloadValue> = { ...form.data, employee_id: form.data.employee_id || null };

    if (!withEmployee || editing) delete data.employee;
    if (editing && !data.password) {
      delete data.password;
      delete data.password_confirmation;
    }

    const options = { onSuccess: () => setOpen(false), onError: form.setError };
    if (editing) router.put(`/users/${editing.id}`, data, options);
    else router.post('/users', data, options);
  };

  return (
    <AppLayout title="Usuarios">
      <Head title="Usuarios" />
      <Card>
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">Gestión de usuarios y roles.</p>
          {can('users.create') && <Button onClick={openCreate}>Nuevo usuario</Button>}
        </div>
        <div className="overflow-x-auto">
          <CatalogTable
            caption="Listado de usuarios"
            columns={userColumns}
            rows={users.data}
            rowKey={(user) => user.id}
            rowHeaderLabel="Nombre"
            rowHeaderSortKey="name"
            indexRoute={usersRoute.index}
            rowHeader={(user) => user.name}
            actions={(user) => (
              <RowActions>
                <ViewAction subject={user.name} onClick={() => setViewing(user)} />
                {can('users.edit') && <EditAction subject={user.name} onClick={() => openEdit(user)} />}
                {can('users.toggle') && (
                  <ToggleAction subject={user.name} active={user.active} onClick={() => setToggleItem(user)} />
                )}
              </RowActions>
            )}
          />
        </div>
        <Pagination records={users} indexRoute={usersRoute.index} />
      </Card>

      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.name : 'Detalle de usuario'}
        fields={
          viewing
            ? [
                { label: 'Nombre', value: viewing.name },
                { label: 'Usuario', value: viewing.username },
                { label: 'Correo', value: viewing.email },
                { label: 'Rol', value: viewing.role },
                { label: 'Empleado', value: viewing.employee },
                { label: 'Estado', value: viewing.active ? 'Activo' : 'Inactivo' }
              ]
            : []
        }
      />

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar usuario' : 'Nuevo usuario'}>
        <UserForm
          form={form}
          roles={roles}
          employees={employees}
          editing={!!editing}
          withEmployee={withEmployee}
          onToggleEmployee={setWithEmployee}
          onSubmit={submit}
          onCancel={() => setOpen(false)}
        />
      </Dialog>

      <ConfirmDialog
        open={!!toggleItem}
        onClose={() => setToggleItem(null)}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${toggleItem?.name}"?`}
        onConfirm={() =>
          toggleItem && router.patch(`/users/${toggleItem.id}/toggle`, {}, { onFinish: () => setToggleItem(null) })
        }
      />
    </AppLayout>
  );
}
