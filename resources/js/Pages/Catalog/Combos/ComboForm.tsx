import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { FieldError } from '@/Components/Common/FieldError';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { ImageField } from '@/Components/Catalog/ImageField';
import routes from '@/routes/combos';
import { ComboItemEditor } from './ComboItemEditor';
import type { ComboFormValues, ComboProductOption, ComboRecord } from './types';

type Props = {
  record: ComboRecord | null;
  products: ComboProductOption[];
  onSuccess: () => void;
  onCancel: () => void;
};

function initialValues(record: ComboRecord | null): ComboFormValues {
  return {
    name: record?.name ?? '',
    description: record?.description ?? '',
    price: record?.price ?? '0',
    active: record?.active ?? true,
    items: (record?.items ?? []).map((item) => ({
      product_id: String(item.product_id),
      quantity: String(item.quantity)
    }))
  };
}

export function ComboForm({ record, products, onSuccess, onCancel }: Props) {
  const form = useForm<ComboFormValues>(initialValues(record));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const route = record === null ? routes.store() : routes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="catalog-form space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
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
      <div>
        <Label htmlFor="field-price">Precio del combo (Bs)</Label>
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
      <ImageField
        id="field-image"
        label="Imagen"
        existingUrl={record?.image_url}
        file={form.data.image}
        error={form.errors.image}
        onChange={(file) => form.setData('image', file)}
      />
      <ComboItemEditor
        items={form.data.items}
        products={products}
        price={form.data.price}
        errors={form.errors}
        onChange={(items) => form.setData('items', items)}
      />
      <label className="flex items-center gap-2 text-sm" htmlFor="field-active">
        <input
          id="field-active"
          type="checkbox"
          checked={form.data.active}
          onChange={(event) => form.setData('active', event.target.checked)}
        />
        Activo
      </label>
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
