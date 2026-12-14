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
import employeesRoute from '@/routes/employees';
import { EmployeeForm } from './EmployeeForm';
import { emptyEmployee } from './types';
import type { Employee } from './types';

type Props = {
  employees: Paginated<Employee>;
  areas: { id: number; name: string }[];
  positions: { id: number; name: string; area_id: number }[];
};

const employeeColumns: CatalogColumn<Employee>[] = [
  { key: 'code', label: 'Código', render: (employee) => employee.code, sortKey: 'code' },
  { key: 'email', label: 'Correo', render: (employee) => employee.email ?? '-', sortKey: 'email' },
  { key: 'area', label: 'Área', render: (employee) => employee.area ?? '-' },
  { key: 'position', label: 'Puesto', render: (employee) => employee.position ?? '-' },
  {
    key: 'active',
    label: 'Estado',
    render: (employee) => (employee.active ? 'Activo' : 'Inactivo'),
    sortKey: 'active'
  }
];

export default function EmployeesIndex({ employees, areas, positions }: Props) {
  const can = useCan();
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<Employee | null>(null);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [toggleItem, setToggleItem] = useState<Employee | null>(null);
  const form = useForm(emptyEmployee);

  const openCreate = () => {
    form.setData(emptyEmployee);
    form.clearErrors();
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (employee: Employee) => {
    form.setData({
      code: employee.code,
      ci: employee.ci ?? '',
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email ?? '',
      phone: employee.phone ?? '',
      area_id: employee.area_id ? String(employee.area_id) : '',
      position_id: employee.position_id ? String(employee.position_id) : '',
      active: employee.active
    });
    form.clearErrors();
    setEditing(employee);
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const options = { onSuccess: () => setOpen(false) };
    if (editing) form.put(`/employees/${editing.id}`, options);
    else form.post('/employees', options);
  };

  return (
    <AppLayout title="Empleados">
      <Head title="Empleados" />
      <Card>
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">Gestión de empleados.</p>
          {can('employees.create') && <Button onClick={openCreate}>Nuevo empleado</Button>}
        </div>
        <div className="overflow-x-auto">
          <CatalogTable
            caption="Listado de empleados"
            columns={employeeColumns}
            rows={employees.data}
            rowKey={(employee) => employee.id}
            rowHeaderLabel="Nombre"
            rowHeaderSortKey="name"
            indexRoute={employeesRoute.index}
            rowHeader={(employee) => `${employee.first_name} ${employee.last_name}`}
            actions={(employee) => {
              const name = `${employee.first_name} ${employee.last_name}`;

              return (
                <RowActions>
                  <ViewAction subject={name} onClick={() => setViewing(employee)} />
                  {can('employees.edit') && <EditAction subject={name} onClick={() => openEdit(employee)} />}
                  {can('employees.toggle') && (
                    <ToggleAction subject={name} active={employee.active} onClick={() => setToggleItem(employee)} />
                  )}
                </RowActions>
              );
            }}
          />
        </div>
        <Pagination records={employees} indexRoute={employeesRoute.index} />
      </Card>

      <DetailDialog
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? `${viewing.first_name} ${viewing.last_name}` : 'Detalle de empleado'}
        fields={
          viewing
            ? [
                { label: 'Código', value: viewing.code },
                { label: 'Nombre', value: `${viewing.first_name} ${viewing.last_name}` },
                { label: 'CI', value: viewing.ci },
                { label: 'Correo', value: viewing.email },
                { label: 'Teléfono', value: viewing.phone },
                { label: 'Área', value: viewing.area },
                { label: 'Puesto', value: viewing.position },
                { label: 'Estado', value: viewing.active ? 'Activo' : 'Inactivo' }
              ]
            : []
        }
      />

      <Dialog open={open} onClose={() => setOpen(false)} title={editing ? 'Editar empleado' : 'Nuevo empleado'}>
        <EmployeeForm
          form={form}
          areas={areas}
          positions={positions}
          onSubmit={submit}
          onCancel={() => setOpen(false)}
        />
      </Dialog>

      <ConfirmDialog
        open={!!toggleItem}
        onClose={() => setToggleItem(null)}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${toggleItem?.first_name ?? ''} ${toggleItem?.last_name ?? ''}"?`}
        onConfirm={() =>
          toggleItem && router.patch(`/employees/${toggleItem.id}/toggle`, {}, { onFinish: () => setToggleItem(null) })
        }
      />
    </AppLayout>
  );
}
