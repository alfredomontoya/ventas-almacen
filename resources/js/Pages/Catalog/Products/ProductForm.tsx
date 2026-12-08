import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import routes from '@/routes/products';
import { IdentityFields, PriceFields } from './ProductIdentityFields';
import { TireFields, VehicleTypeField } from './ProductTechnicalFields';
import { ProductImageEditor } from './ProductImageEditor';
import type { ProductFormValues, ProductOptions, ProductRecord } from './types';

type Props = {
  record: ProductRecord | null;
  options: ProductOptions;
  onSuccess: () => void;
  onCancel: () => void;
};

function initialValues(record: ProductRecord | null): ProductFormValues {
  return {
    code: record?.code ?? '',
    sku: record?.sku ?? '',
    barcode: record?.barcode ?? '',
    name: record?.name ?? '',
    description: record?.description ?? '',
    category_id: String(record?.category_id ?? ''),
    subcategory_id: String(record?.subcategory_id ?? ''),
    brand_id: String(record?.brand_id ?? ''),
    model: record?.model ?? '',
    measure: record?.measure ?? '',
    type: record?.type ?? '',
    unit: record?.unit ?? 'unidad',
    purchase_price: record?.purchase_price ?? '0',
    sale_price: record?.sale_price ?? '0',
    minimum_stock: String(record?.minimum_stock ?? 0),
    width: record?.width ?? '',
    profile: record?.profile ?? '',
    rim_diameter: record?.rim_diameter ?? '',
    load_index: record?.load_index ?? '',
    speed_index: record?.speed_index ?? '',
    construction_type: record?.construction_type ?? '',
    terrain_type: record?.terrain_type ?? '',
    dot_info: record?.dot_info ?? '',
    active: record?.active ?? true,
    featured: record?.featured ?? false,
    vehicle_types: record?.vehicle_type_ids ?? [],
    images: [],
    image_entries: (record?.images ?? []).map((image) => ({
      id: image.id,
      is_primary: image.is_primary,
      sort_order: image.sort_order,
      remove: false
    }))
  };
}

export function ProductForm({ record, options, onSuccess, onCancel }: Props) {
  const form = useForm<ProductFormValues>(initialValues(record));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const route = record === null ? routes.store() : routes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="catalog-form space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <IdentityFields form={form} options={options} />
      <PriceFields form={form} />
      <TireFields form={form} />
      <VehicleTypeField form={form} options={options.vehicleTypes} />
      <ProductImageEditor
        existing={record?.images ?? []}
        entries={form.data.image_entries}
        files={form.data.images}
        errors={form.errors}
        onEntryChange={(index, patch) => {
          const entries = [...form.data.image_entries];
          entries[index] = { ...entries[index], ...patch };
          form.setData('image_entries', entries);
        }}
        onFilesChange={(files) => form.setData('images', files)}
      />
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm" htmlFor="field-active">
          <input
            id="field-active"
            type="checkbox"
            checked={form.data.active}
            onChange={(event) => form.setData('active', event.target.checked)}
          />
          Activo
        </label>
        <label className="flex items-center gap-2 text-sm" htmlFor="field-featured">
          <input
            id="field-featured"
            type="checkbox"
            checked={form.data.featured}
            onChange={(event) => form.setData('featured', event.target.checked)}
          />
          Destacado en el sitio público
        </label>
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
