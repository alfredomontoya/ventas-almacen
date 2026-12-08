import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { CheckboxField, TextField } from '@/Components/Phase4/FormFields';
import type { WarehouseRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import warehouseRoutes from '@/routes/warehouses';

type Props = {
  record: WarehouseRecord | null;
  onSuccess: () => void;
  onCancel: () => void;
};

type WarehouseFormValues = {
  code: string;
  name: string;
  address: string;
  is_default: boolean;
  active: boolean;
};

function initialValues(record: WarehouseRecord | null): WarehouseFormValues {
  return {
    code: record?.code ?? '',
    name: record?.name ?? '',
    address: record?.address ?? '',
    is_default: record?.is_default ?? false,
    active: record?.active ?? true
  };
}

type Form = ReturnType<typeof useForm<WarehouseFormValues>>;

function WarehouseFields({ form }: { form: Form }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        field="code"
        label="Código"
        value={form.data.code}
        onChange={(value) => form.setData('code', value)}
        error={form.errors.code}
        required
      />
      <TextField
        field="name"
        label="Nombre"
        value={form.data.name}
        onChange={(value) => form.setData('name', value)}
        error={form.errors.name}
        required
      />
      <TextField
        field="address"
        label="Dirección"
        value={form.data.address}
        onChange={(value) => form.setData('address', value)}
        error={form.errors.address}
      />
      <CheckboxField
        field="is_default"
        label="Almacén predeterminado"
        checked={form.data.is_default}
        onChange={(checked) => form.setData('is_default', checked)}
        error={form.errors.is_default}
      />
      <CheckboxField
        field="active"
        label="Activo"
        checked={form.data.active}
        onChange={(checked) => form.setData('active', checked)}
        error={form.errors.active}
      />
    </div>
  );
}

export function WarehouseForm({ record, onSuccess, onCancel }: Props) {
  const form = useForm<WarehouseFormValues>(initialValues(record));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const route = record === null ? warehouseRoutes.store() : warehouseRoutes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <WarehouseFields form={form} />
      <div className="flex justify-end gap-2">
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
