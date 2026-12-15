import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { FieldError } from '@/Components/Common/FieldError';
import { FormErrorSummary } from './FormErrorSummary';
import { ImageField } from './ImageField';
import type { CrudRoutes, Option, SimpleFields, SimpleRecord } from './types';

export type SimpleFormValues = {
  name: string;
  description: string;
  active: boolean;
  category_id: string;
  price: string;
  duration_minutes: string;
  featured: boolean;
  image?: File;
};

type Form = ReturnType<typeof useForm<SimpleFormValues>>;

type Props = {
  record: SimpleRecord | null;
  fields: SimpleFields;
  options: Option[];
  routes: CrudRoutes;
  onSuccess: () => void;
  onCancel: () => void;
};

function initialValues(record: SimpleRecord | null, options: Option[]): SimpleFormValues {
  return {
    name: record?.name ?? '',
    description: record?.description ?? '',
    active: record?.active ?? true,
    category_id: String(record?.category_id ?? options[0]?.id ?? ''),
    price: record?.price ?? '0',
    duration_minutes: record?.duration_minutes ? String(record.duration_minutes) : '',
    featured: record?.featured ?? false
  };
}

function BasicFields({ form, showFeatured }: { form: Form; showFeatured: boolean }) {
  return (
    <>
      <div>
        <Label htmlFor="field-name">Nombre</Label>
        <Input
          id="field-name"
          value={form.data.name}
          onChange={(event) => form.setData('name', event.target.value)}
          aria-invalid={!!form.errors.name}
          aria-describedby={form.errors.name ? 'field-name-error' : undefined}
          required
        />
        <FieldError id="field-name-error" message={form.errors.name} />
      </div>
      <div>
        <Label htmlFor="field-description">Descripción</Label>
        <Input
          id="field-description"
          value={form.data.description}
          onChange={(event) => form.setData('description', event.target.value)}
        />
      </div>
      <label className="flex items-center gap-2 text-sm" htmlFor="field-active">
        <input
          id="field-active"
          type="checkbox"
          checked={form.data.active}
          onChange={(event) => form.setData('active', event.target.checked)}
        />
        Activo
      </label>
      {showFeatured ? (
        <label className="flex items-center gap-2 text-sm" htmlFor="field-featured">
          <input
            id="field-featured"
            type="checkbox"
            checked={form.data.featured}
            onChange={(event) => form.setData('featured', event.target.checked)}
          />
          Destacado en el sitio público
        </label>
      ) : null}
    </>
  );
}

function CategoryField({ form, options }: { form: Form; options: Option[] }) {
  return (
    <div>
      <Label htmlFor="field-category_id">Categoría</Label>
      <Select
        id="field-category_id"
        value={form.data.category_id}
        onChange={(event) => form.setData('category_id', event.target.value)}
        aria-invalid={!!form.errors.category_id}
        aria-describedby={form.errors.category_id ? 'field-category_id-error' : undefined}
        required
      >
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </Select>
      <FieldError id="field-category_id-error" message={form.errors.category_id} />
    </div>
  );
}

function PriceFields({ form }: { form: Form }) {
  return (
    <>
      <div>
        <Label htmlFor="field-price">Precio (Bs)</Label>
        <Input
          id="field-price"
          type="number"
          min="0"
          step="0.01"
          value={form.data.price}
          onChange={(event) => form.setData('price', event.target.value)}
          aria-invalid={!!form.errors.price}
          aria-describedby={form.errors.price ? 'field-price-error' : undefined}
          required
        />
        <FieldError id="field-price-error" message={form.errors.price} />
      </div>
      <div>
        <Label htmlFor="field-duration_minutes">Duración (minutos)</Label>
        <Input
          id="field-duration_minutes"
          type="number"
          min="1"
          value={form.data.duration_minutes}
          onChange={(event) => form.setData('duration_minutes', event.target.value)}
        />
      </div>
    </>
  );
}

export function SimpleCatalogForm({ record, fields, options, routes, onSuccess, onCancel }: Props) {
  const form = useForm<SimpleFormValues>(initialValues(record, options));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const route = record === null ? routes.store() : routes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="catalog-form space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <BasicFields form={form} showFeatured={fields.featured === true} />
      {fields.category && <CategoryField form={form} options={options} />}
      {fields.price && <PriceFields form={form} />}
      {fields.image && (
        <ImageField
          id="field-image"
          label="Imagen"
          existingUrl={record?.image_url}
          file={form.data.image}
          error={form.errors.image}
          onChange={(file) => form.setData('image', file)}
        />
      )}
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
