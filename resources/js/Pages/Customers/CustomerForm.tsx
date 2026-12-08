import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { ImageField } from '@/Components/Catalog/ImageField';
import { CheckboxField, SelectField, TextField, type SelectOption } from '@/Components/Phase4/FormFields';
import type { CustomerRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import customerRoutes from '@/routes/customers';

type Props = {
  record: CustomerRecord | null;
  onSuccess: () => void;
  onCancel: () => void;
};

type CustomerFormValues = {
  name: string;
  document_type: string;
  document_number: string;
  nit: string;
  business_name: string;
  address: string;
  phone: string;
  email: string;
  notes: string;
  active: boolean;
  photo?: File;
};

type Form = ReturnType<typeof useForm<CustomerFormValues>>;

const documentTypes: SelectOption[] = [
  { value: 'CI', label: 'Cédula de identidad' },
  { value: 'NIT', label: 'NIT' },
  { value: 'PASSPORT', label: 'Pasaporte' },
  { value: 'RUC', label: 'RUC' }
];

function initialValues(record: CustomerRecord | null): CustomerFormValues {
  return {
    name: record?.name ?? '',
    document_type: record?.document_type ?? 'CI',
    document_number: record?.document_number ?? '',
    nit: record?.nit ?? '',
    business_name: record?.business_name ?? '',
    address: record?.address ?? '',
    phone: record?.phone ?? '',
    email: record?.email ?? '',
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
      <SelectField
        field="document_type"
        label="Tipo de documento"
        value={form.data.document_type}
        options={documentTypes}
        onChange={(value) => form.setData('document_type', value)}
        error={form.errors.document_type}
      />
      <TextField
        field="document_number"
        label="Número de documento"
        value={form.data.document_number}
        onChange={(value) => form.setData('document_number', value)}
        error={form.errors.document_number}
      />
      <TextField
        field="nit"
        label="NIT"
        value={form.data.nit}
        onChange={(value) => form.setData('nit', value)}
        error={form.errors.nit}
      />
      <TextField
        field="business_name"
        label="Razón social"
        value={form.data.business_name}
        onChange={(value) => form.setData('business_name', value)}
        error={form.errors.business_name}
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
    </>
  );
}

function NotesPhotoFields({ form, record }: { form: Form; record: CustomerRecord | null }) {
  return (
    <>
      <TextField
        field="notes"
        label="Notas"
        value={form.data.notes}
        onChange={(value) => form.setData('notes', value)}
        error={form.errors.notes}
      />
      <ImageField
        id="field-photo"
        label="Foto"
        existingUrl={record?.photo_url}
        file={form.data.photo}
        error={form.errors.photo}
        onChange={(file) => form.setData('photo', file)}
      />
      <CheckboxField
        field="active"
        label="Activo"
        checked={form.data.active}
        onChange={(checked) => form.setData('active', checked)}
        error={form.errors.active}
      />
    </>
  );
}

export function CustomerForm({ record, onSuccess, onCancel }: Props) {
  const form = useForm<CustomerFormValues>(initialValues(record));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const route = record === null ? customerRoutes.store() : customerRoutes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <div className="grid gap-4 sm:grid-cols-2">
        <IdentityFields form={form} />
        <ContactFields form={form} />
        <NotesPhotoFields form={form} record={record} />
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
