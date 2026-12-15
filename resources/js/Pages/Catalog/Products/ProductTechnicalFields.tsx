import type { Option } from '@/Components/Catalog/types';
import { TextField, type ProductForm } from './ProductFields';

export function TireFields({ form }: { form: ProductForm }) {
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      <TextField
        id="field-width"
        label="Ancho"
        type="number"
        step="0.01"
        min="0"
        value={form.data.width}
        onChange={(value) => form.setData('width', value)}
      />
      <TextField
        id="field-profile"
        label="Perfil"
        type="number"
        step="0.01"
        min="0"
        value={form.data.profile}
        onChange={(value) => form.setData('profile', value)}
      />
      <TextField
        id="field-rim_diameter"
        label="Diámetro de aro"
        type="number"
        step="0.01"
        min="0"
        value={form.data.rim_diameter}
        onChange={(value) => form.setData('rim_diameter', value)}
      />
      <TextField
        id="field-load_index"
        label="Índice de carga"
        value={form.data.load_index}
        onChange={(value) => form.setData('load_index', value)}
      />
      <TextField
        id="field-speed_index"
        label="Índice de velocidad"
        value={form.data.speed_index}
        onChange={(value) => form.setData('speed_index', value)}
      />
      <TextField
        id="field-construction_type"
        label="Construcción"
        value={form.data.construction_type}
        onChange={(value) => form.setData('construction_type', value)}
      />
      <TextField
        id="field-terrain_type"
        label="Terreno"
        value={form.data.terrain_type}
        onChange={(value) => form.setData('terrain_type', value)}
      />
      <TextField
        id="field-dot_info"
        label="Información DOT"
        value={form.data.dot_info}
        onChange={(value) => form.setData('dot_info', value)}
      />
    </div>
  );
}

export function VehicleTypeField({ form, options }: { form: ProductForm; options: Option[] }) {
  const toggle = (id: number, checked: boolean) => {
    const selected = form.data.vehicle_types;
    form.setData('vehicle_types', checked ? [...selected, id] : selected.filter((item) => item !== id));
  };

  return (
    <fieldset id="field-vehicle_types" tabIndex={-1} className="rounded-xl border border-[var(--border)] p-4">
      <legend className="px-1 text-sm font-medium">Compatibilidad por tipo de vehículo</legend>
      <p className="mb-3 text-xs text-[var(--muted)]">Selecciona todos los que apliquen.</p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((option) => {
          const checked = form.data.vehicle_types.includes(option.id);
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                checked
                  ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                  : 'border-[var(--border)] bg-[var(--panel-alt)] hover:bg-[var(--hover)]'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => toggle(option.id, event.target.checked)}
                className="h-4 w-4"
              />
              <span>{option.name}</span>
            </label>
          );
        })}
      </div>
      {form.errors.vehicle_types && <p className="mt-2 text-sm text-[var(--danger)]">{form.errors.vehicle_types}</p>}
    </fieldset>
  );
}

export function PriceFields({ form }: { form: ProductForm }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <TextField
        id="field-purchase_price"
        label="Precio de compra (Bs)"
        type="number"
        step="0.01"
        min="0"
        value={form.data.purchase_price}
        error={form.errors.purchase_price}
        required
        onChange={(value) => form.setData('purchase_price', value)}
      />
      <TextField
        id="field-sale_price"
        label="Precio de venta (Bs)"
        type="number"
        step="0.01"
        min="0"
        value={form.data.sale_price}
        error={form.errors.sale_price}
        required
        onChange={(value) => form.setData('sale_price', value)}
      />
      <TextField
        id="field-minimum_stock"
        label="Stock mínimo"
        type="number"
        min="0"
        value={form.data.minimum_stock}
        error={form.errors.minimum_stock}
        required
        onChange={(value) => form.setData('minimum_stock', value)}
      />
    </div>
  );
}
