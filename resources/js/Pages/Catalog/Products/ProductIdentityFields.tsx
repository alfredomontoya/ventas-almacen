import { WandSparkles } from 'lucide-react';
import { Button } from '@/Components/ui/Button';
import { Label } from '@/Components/ui/Label';
import { SelectField, TextField, type ProductForm } from './ProductFields';
import { PriceFields, TireFields, VehicleTypeField } from './ProductTechnicalFields';
import type { ProductOptions } from './types';

const unitOptions = ['unidad', 'juego', 'par', 'litro', 'galón', 'metro'];

type IdentificationProps = {
  form: ProductForm;
  options: ProductOptions;
  manualCodes: boolean;
  preview: { code: string; sku: string } | null;
  isEditing: boolean;
  onToggleManualCodes: () => void;
  onGenerateCodes: () => void;
};

export function ProductIdentificationFields({
  form,
  options,
  manualCodes,
  preview,
  isEditing,
  onToggleManualCodes,
  onGenerateCodes
}: IdentificationProps) {
  const subcategories = form.data.category_id
    ? options.subcategories.filter((option) => String(option.category_id) === form.data.category_id)
    : options.subcategories;

  const codeReadOnly = !manualCodes && !isEditing;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-xs text-[var(--muted)]">
          El código y SKU se generan automáticamente por categoría y marca al guardar.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="ghost" onClick={onGenerateCodes} disabled={!preview || codeReadOnly}>
            <WandSparkles className="h-4 w-4" aria-hidden="true" />
            Generar ahora
          </Button>
          <Button type="button" variant="ghost" onClick={onToggleManualCodes}>
            {manualCodes ? 'Usar automático' : 'Editar manualmente'}
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          id="field-name"
          label="Nombre del producto"
          value={form.data.name}
          error={form.errors.name}
          required
          onChange={(value) => form.setData('name', value)}
        />
        <TextField
          id="field-model"
          label="Modelo"
          value={form.data.model}
          onChange={(value) => form.setData('model', value)}
        />
        <SelectField
          id="field-category_id"
          label="Categoría"
          value={form.data.category_id}
          options={options.categories}
          error={form.errors.category_id}
          onChange={(value) => {
            form.setData((data) => ({ ...data, category_id: value, subcategory_id: '' }));
          }}
        />
        <SelectField
          id="field-subcategory_id"
          label="Subcategoría"
          value={form.data.subcategory_id}
          options={subcategories}
          error={form.errors.subcategory_id}
          onChange={(value) => form.setData('subcategory_id', value)}
        />
        <SelectField
          id="field-brand_id"
          label="Marca"
          value={form.data.brand_id}
          options={options.brands}
          error={form.errors.brand_id}
          onChange={(value) => form.setData('brand_id', value)}
        />
        <TextField
          id="field-barcode"
          label="Código de barras"
          value={form.data.barcode}
          error={form.errors.barcode}
          onChange={(value) => form.setData('barcode', value)}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="field-code">Código interno</Label>
          <input
            id="field-code"
            value={codeReadOnly ? (preview?.code ?? 'Se generará al guardar') : form.data.code}
            readOnly={codeReadOnly}
            onChange={(event) => {
              form.setData('code', event.target.value.toUpperCase());
            }}
            aria-invalid={!!form.errors.code}
            aria-describedby={form.errors.code ? 'field-code-error' : undefined}
            required={manualCodes || isEditing}
            className={`mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm ${codeReadOnly ? 'bg-[var(--bg)] text-[var(--muted)]' : 'bg-[var(--panel-alt)] text-[var(--text)]'}`}
            placeholder="Ej. LLA-0001"
          />
          {form.errors.code && (
            <p id="field-code-error" className="mt-1 text-sm text-[var(--danger)]">
              {form.errors.code}
            </p>
          )}
          {codeReadOnly && <p className="mt-1 text-xs text-[var(--muted)]">Formato: CATEGORÍA-0001 (automático).</p>}
        </div>
        <div>
          <Label htmlFor="field-sku">SKU</Label>
          <input
            id="field-sku"
            value={codeReadOnly ? (preview?.sku ?? 'Se generará al guardar') : form.data.sku}
            readOnly={codeReadOnly}
            onChange={(event) => {
              form.setData('sku', event.target.value.toUpperCase());
            }}
            aria-invalid={!!form.errors.sku}
            aria-describedby={form.errors.sku ? 'field-sku-error' : undefined}
            required={manualCodes || isEditing}
            className={`mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm ${codeReadOnly ? 'bg-[var(--bg)] text-[var(--muted)]' : 'bg-[var(--panel-alt)] text-[var(--text)]'}`}
            placeholder="Ej. PIR-LLA-0001"
          />
          {form.errors.sku && (
            <p id="field-sku-error" className="mt-1 text-sm text-[var(--danger)]">
              {form.errors.sku}
            </p>
          )}
          {codeReadOnly && (
            <p className="mt-1 text-xs text-[var(--muted)]">Formato: MARCA-CATEGORÍA-CÓDIGO (automático).</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductPresentationFields({ form }: { form: ProductForm }) {
  const currentUnit = form.data.unit || 'unidad';
  const hasCustomUnit = !unitOptions.includes(currentUnit);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <fieldset id="field-unit-choice" tabIndex={-1}>
          <legend className="mb-2 text-sm font-medium">Unidad de medida</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {unitOptions.map((unit) => (
              <label
                key={unit}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${currentUnit === unit && !hasCustomUnit ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--text)]' : 'border-[var(--border)] bg-[var(--panel-alt)] hover:bg-[var(--hover)]'}`}
              >
                <input
                  type="radio"
                  name="product-unit"
                  value={unit}
                  checked={currentUnit === unit && !hasCustomUnit}
                  onChange={() => form.setData('unit', unit)}
                />
                <span className="capitalize">{unit}</span>
              </label>
            ))}
            <label
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${hasCustomUnit ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--text)]' : 'border-[var(--border)] bg-[var(--panel-alt)] hover:bg-[var(--hover)]'}`}
            >
              <input
                type="radio"
                name="product-unit"
                value="__custom__"
                checked={hasCustomUnit}
                onChange={() => {
                  if (!hasCustomUnit) form.setData('unit', '');
                }}
              />
              Otra
            </label>
          </div>
          {hasCustomUnit && (
            <div className="mt-3 max-w-xs">
              <TextField
                id="field-unit"
                label="Unidad personalizada"
                value={form.data.unit}
                error={form.errors.unit}
                required
                onChange={(value) => form.setData('unit', value)}
              />
            </div>
          )}
          {!hasCustomUnit && form.errors.unit && (
            <p className="mt-2 text-sm text-[var(--danger)]">{form.errors.unit}</p>
          )}
        </fieldset>

        <div>
          <Label htmlFor="field-description">Descripción</Label>
          <textarea
            id="field-description"
            rows={5}
            value={form.data.description}
            onChange={(event) => form.setData('description', event.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)]"
            placeholder="Detalle corto del producto, uso o compatibilidad."
          />
          {form.errors.description && <p className="mt-1 text-sm text-[var(--danger)]">{form.errors.description}</p>}
        </div>
      </div>

      <fieldset className="rounded-lg border border-[var(--border)] p-4">
        <legend className="px-1 text-sm font-medium">Estado de publicación</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3 text-sm transition-colors hover:bg-[var(--hover)]">
            <input
              id="field-active"
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={form.data.active}
              onChange={(event) => form.setData('active', event.target.checked)}
            />
            <span>
              <span className="block font-medium">Activo</span>
              <span className="block text-[var(--muted)]">Disponible para usar en el sistema.</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3 text-sm transition-colors hover:bg-[var(--hover)]">
            <input
              id="field-featured"
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={form.data.featured}
              onChange={(event) => form.setData('featured', event.target.checked)}
            />
            <span>
              <span className="block font-medium">Destacado en sitio público</span>
              <span className="block text-[var(--muted)]">Se prioriza en la vitrina pública.</span>
            </span>
          </label>
        </div>
      </fieldset>
    </div>
  );
}

export function ProductMeasureFields({ form }: { form: ProductForm }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          id="field-measure"
          label="Medida comercial"
          value={form.data.measure}
          onChange={(value) => form.setData('measure', value)}
          placeholder="Ej. 205/55 R16"
        />
        <TextField
          id="field-type"
          label="Tipo / uso"
          value={form.data.type}
          onChange={(value) => form.setData('type', value)}
          placeholder="Ej. Radial, AT, HT"
        />
      </div>
      <TireFields form={form} />
    </div>
  );
}

export function ProductCompatibilityFields({ form, options }: { form: ProductForm; options: ProductOptions }) {
  return <VehicleTypeField form={form} options={options.vehicleTypes} />;
}

export function ProductPricingFields({ form }: { form: ProductForm }) {
  const purchase = Number(form.data.purchase_price || 0);
  const sale = Number(form.data.sale_price || 0);
  const margin = sale - purchase;
  const marginPct = purchase > 0 ? (margin / purchase) * 100 : null;

  return (
    <div className="space-y-4">
      <PriceFields form={form} />
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3">
          <p className="text-xs text-[var(--muted)]">Margen estimado</p>
          <p className={`mt-1 text-lg font-semibold ${margin < 0 ? 'text-[var(--danger)]' : 'text-[var(--ok)]'}`}>
            Bs {margin.toFixed(2)}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3">
          <p className="text-xs text-[var(--muted)]">Margen %</p>
          <p className="mt-1 text-lg font-semibold">{marginPct === null ? '-' : `${marginPct.toFixed(2)}%`}</p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3">
          <p className="text-xs text-[var(--muted)]">Sugerencia</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {margin < 0
              ? 'El precio de venta está por debajo del costo.'
              : 'Verifica que el margen cubra gastos y comisión.'}
          </p>
        </div>
      </div>
    </div>
  );
}
