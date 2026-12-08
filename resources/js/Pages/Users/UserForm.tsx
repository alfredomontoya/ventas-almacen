import type { InertiaForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { FieldError } from '@/Components/Common/FieldError';
import type { UserFormData } from './types';

type Props = {
  form: InertiaForm<UserFormData>;
  roles: string[];
  employees: { id: number; name: string }[];
  editing: boolean;
  withEmployee: boolean;
  onToggleEmployee: (value: boolean) => void;
  onSubmit: (event: React.FormEvent) => void;
  onCancel: () => void;
};

export function UserForm({
  form,
  roles,
  employees,
  editing,
  withEmployee,
  onToggleEmployee,
  onSubmit,
  onCancel
}: Props) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div>
        <Label htmlFor="u-name">Nombre</Label>
        <Input id="u-name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
        <FieldError id="u-name-err" message={form.errors.name} />
      </div>
      <div>
        <Label htmlFor="u-username">Usuario</Label>
        <Input id="u-username" value={form.data.username} onChange={(e) => form.setData('username', e.target.value)} />
        <FieldError id="u-username-err" message={form.errors.username} />
      </div>
      <div>
        <Label htmlFor="u-email">Correo</Label>
        <Input
          id="u-email"
          type="email"
          value={form.data.email}
          onChange={(e) => form.setData('email', e.target.value)}
        />
        <FieldError id="u-email-err" message={form.errors.email} />
      </div>
      <div>
        <Label htmlFor="u-role">Rol</Label>
        <Select id="u-role" value={form.data.role} onChange={(e) => form.setData('role', e.target.value)}>
          <option value="">Seleccione</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </Select>
        <FieldError id="u-role-err" message={form.errors.role} />
      </div>
      <div>
        <Label htmlFor="u-pass">Contraseña{editing ? ' (opcional)' : ''}</Label>
        <Input
          id="u-pass"
          type="password"
          autoComplete="new-password"
          value={form.data.password}
          onChange={(e) => form.setData('password', e.target.value)}
        />
        <FieldError id="u-pass-err" message={form.errors.password} />
      </div>
      <div>
        <Label htmlFor="u-passc">Confirmar contraseña</Label>
        <Input
          id="u-passc"
          type="password"
          autoComplete="new-password"
          value={form.data.password_confirmation}
          onChange={(e) => form.setData('password_confirmation', e.target.value)}
        />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="u-emp">Empleado existente</Label>
        <Select id="u-emp" value={form.data.employee_id} onChange={(e) => form.setData('employee_id', e.target.value)}>
          <option value="">Sin empleado</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </Select>
        <FieldError id="u-emp-err" message={form.errors.employee_id} />
      </div>
      {!editing && (
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input type="checkbox" checked={withEmployee} onChange={(e) => onToggleEmployee(e.target.checked)} /> Crear
          empleado rápido
        </label>
      )}
      {withEmployee && !editing && (
        <>
          <div>
            <Label htmlFor="ue-code">Código empleado</Label>
            <Input
              id="ue-code"
              value={form.data.employee.code}
              onChange={(e) => form.setData('employee', { ...form.data.employee, code: e.target.value })}
            />
            <FieldError id="ue-code-err" message={form.errors['employee.code']} />
          </div>
          <div>
            <Label htmlFor="ue-ci">CI</Label>
            <Input
              id="ue-ci"
              value={form.data.employee.ci}
              onChange={(e) => form.setData('employee', { ...form.data.employee, ci: e.target.value })}
            />
            <FieldError id="ue-ci-err" message={form.errors['employee.ci']} />
          </div>
          <div>
            <Label htmlFor="ue-fn">Nombres</Label>
            <Input
              id="ue-fn"
              value={form.data.employee.first_name}
              onChange={(e) => form.setData('employee', { ...form.data.employee, first_name: e.target.value })}
            />
            <FieldError id="ue-fn-err" message={form.errors['employee.first_name']} />
          </div>
          <div>
            <Label htmlFor="ue-ln">Apellidos</Label>
            <Input
              id="ue-ln"
              value={form.data.employee.last_name}
              onChange={(e) => form.setData('employee', { ...form.data.employee, last_name: e.target.value })}
            />
            <FieldError id="ue-ln-err" message={form.errors['employee.last_name']} />
          </div>
        </>
      )}
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" checked={form.data.active} onChange={(e) => form.setData('active', e.target.checked)} />{' '}
        Activo
      </label>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={form.processing}>
          Guardar
        </Button>
      </div>
    </form>
  );
}
