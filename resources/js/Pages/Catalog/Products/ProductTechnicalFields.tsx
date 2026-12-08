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
    <fieldset className="rounded-md border border-[var(--border)] p-3">
      <legend className="px-1 text-sm font-medium">Tipos de vehículo</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {options.map((option) => (
          <label key={option.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.data.vehicle_types.includes(option.id)}
              onChange={(event) => toggle(option.id, event.target.checked)}
            />
            {option.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
