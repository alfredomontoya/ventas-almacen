import type { InertiaForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { FieldError } from '@/Components/Common/FieldError';
import type { EmployeeFormData } from './types';

type Props = {
  form: InertiaForm<EmployeeFormData>;
  areas: { id: number; name: string }[];
  positions: { id: number; name: string; area_id: number }[];
  onSubmit: (event: React.FormEvent) => void;
  onCancel: () => void;
};

export function EmployeeForm({ form, areas, positions, onSubmit, onCancel }: Props) {
  const filteredPositions = positions.filter(
    (position) => !form.data.area_id || String(position.area_id) === form.data.area_id
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <div>
        <Label htmlFor="emp-code">Código</Label>
        <Input
          id="emp-code"
          value={form.data.code}
          onChange={(e) => form.setData('code', e.target.value)}
          aria-invalid={!!form.errors.code}
          aria-describedby={form.errors.code ? 'emp-code-err' : undefined}
        />
        <FieldError id="emp-code-err" message={form.errors.code} />
      </div>
      <div>
        <Label htmlFor="emp-ci">CI</Label>
        <Input id="emp-ci" value={form.data.ci} onChange={(e) => form.setData('ci', e.target.value)} />
        <FieldError id="emp-ci-err" message={form.errors.ci} />
      </div>
      <div>
        <Label htmlFor="emp-fn">Nombres</Label>
        <Input
          id="emp-fn"
          value={form.data.first_name}
          onChange={(e) => form.setData('first_name', e.target.value)}
          aria-invalid={!!form.errors.first_name}
          aria-describedby={form.errors.first_name ? 'emp-fn-err' : undefined}
        />
        <FieldError id="emp-fn-err" message={form.errors.first_name} />
      </div>
      <div>
        <Label htmlFor="emp-ln">Apellidos</Label>
        <Input
          id="emp-ln"
          value={form.data.last_name}
          onChange={(e) => form.setData('last_name', e.target.value)}
          aria-invalid={!!form.errors.last_name}
          aria-describedby={form.errors.last_name ? 'emp-ln-err' : undefined}
        />
        <FieldError id="emp-ln-err" message={form.errors.last_name} />
      </div>
      <div>
        <Label htmlFor="emp-email">Correo</Label>
        <Input
          id="emp-email"
          type="email"
          value={form.data.email}
          onChange={(e) => form.setData('email', e.target.value)}
        />
        <FieldError id="emp-email-err" message={form.errors.email} />
      </div>
      <div>
        <Label htmlFor="emp-phone">Teléfono</Label>
        <Input id="emp-phone" value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
      </div>
      <div>
        <Label htmlFor="emp-area">Área</Label>
        <Select id="emp-area" value={form.data.area_id} onChange={(e) => form.setData('area_id', e.target.value)}>
          <option value="">Sin área</option>
          {areas.map((area) => (
            <option key={area.id} value={area.id}>
              {area.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="emp-pos">Puesto</Label>
        <Select
          id="emp-pos"
          value={form.data.position_id}
          onChange={(e) => form.setData('position_id', e.target.value)}
        >
          <option value="">Sin puesto</option>
          {filteredPositions.map((position) => (
            <option key={position.id} value={position.id}>
              {position.name}
            </option>
          ))}
        </Select>
      </div>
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
