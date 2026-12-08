import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { CheckboxField, TextField } from '@/Components/Phase4/FormFields';
import type { SupplierRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import supplierRoutes from '@/routes/suppliers';

type Props = {
  record: SupplierRecord | null;
  onSuccess: () => void;
  onCancel: () => void;
};

type SupplierFormValues = {
  name: string;
  nit: string;
  address: string;
  phone: string;
  email: string;
  contact_person: string;
  notes: string;
  active: boolean;
};

type Form = ReturnType<typeof useForm<SupplierFormValues>>;

function initialValues(record: SupplierRecord | null): SupplierFormValues {
  return {
    name: record?.name ?? '',
    nit: record?.nit ?? '',
    address: record?.address ?? '',
    phone: record?.phone ?? '',
    email: record?.email ?? '',
    contact_person: record?.contact_person ?? '',
    notes: record?.notes ?? '',
    active: record?.active ?? true
  };
}

function IdentityFields({ form }: { form: Form }) {
  return (
    <>
      <TextField
        field="name"
        label="Nombre"
        value={form.data.name}
        onChange={(value) => form.setData('name', value)}
        error={form.errors.name}
        required
      />
      <TextField
        field="nit"
        label="NIT"
        value={form.data.nit}
        onChange={(value) => form.setData('nit', value)}
        error={form.errors.nit}
        required
      />
      <TextField
        field="contact_person"
        label="Persona de contacto"
        value={form.data.contact_person}
        onChange={(value) => form.setData('contact_person', value)}
        error={form.errors.contact_person}
      />
    </>
  );
}

function ContactFields({ form }: { form: Form }) {
  return (
    <>
      <TextField
        field="phone"
        label="Teléfono"
        value={form.data.phone}
        onChange={(value) => form.setData('phone', value)}
        error={form.errors.phone}
      />
      <TextField
        field="email"
        label="Correo"
        type="email"
        value={form.data.email}
        onChange={(value) => form.setData('email', value)}
        error={form.errors.email}
      />
      <TextField
        field="address"
        label="Dirección"
        value={form.data.address}
        onChange={(value) => form.setData('address', value)}
        error={form.errors.address}
      />
      <TextField
        field="notes"
        label="Notas"
        value={form.data.notes}
        onChange={(value) => form.setData('notes', value)}
        error={form.errors.notes}
      />
    </>
  );
}

export function SupplierForm({ record, onSuccess, onCancel }: Props) {
  const form = useForm<SupplierFormValues>(initialValues(record));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const route = record === null ? supplierRoutes.store() : supplierRoutes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <div className="grid gap-4 sm:grid-cols-2">
        <IdentityFields form={form} />
        <ContactFields form={form} />
        <CheckboxField
          field="active"
          label="Activo"
          checked={form.data.active}
          onChange={(checked) => form.setData('active', checked)}
          error={form.errors.active}
        />
      </div>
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
