import { Head, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FieldError } from '@/Components/Common/FieldError';
import AppLayout from '@/Components/Layouts/AppLayout';
import { SettingsTabs } from '@/Components/Layouts/SettingsTabs';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import preferencesRoutes from '@/routes/settings/preferences';
import type { TableDensity, UserPreferences } from '@/Types/app';

type HomeOption = { value: string; label: string };

type Props = {
  preferences: UserPreferences;
  defaults: UserPreferences;
  warehouses: { id: number; name: string }[];
  homeOptions: HomeOption[];
};

type FormValues = {
  per_page: number;
  per_page_options: number[];
  table_density: TableDensity;
  default_warehouse_id: string;
  home_route: string;
  remember_filters: boolean;
};

const ALL_OPTIONS = [5, 10, 15, 20, 25, 50, 100];

const densityOptions: { value: TableDensity; label: string; description: string }[] = [
  { value: 'comfortable', label: 'Cómoda', description: 'Más espacio entre filas. Ideal para pantallas grandes.' },
  { value: 'compact', label: 'Compacta', description: 'Más filas visibles sin desplazarse. Ideal para laptops.' }
];

export default function PreferencesSettings({ preferences, defaults, warehouses, homeOptions }: Props) {
  const form = useForm<FormValues>({
    per_page: preferences.per_page,
    per_page_options: preferences.per_page_options,
    table_density: preferences.table_density,
    default_warehouse_id: preferences.default_warehouse_id === null ? '' : String(preferences.default_warehouse_id),
    home_route: preferences.home_route,
    remember_filters: preferences.remember_filters
  });

  const toggleOption = (option: number, checked: boolean) => {
    const options = checked
      ? [...form.data.per_page_options, option].sort((a, b) => a - b)
      : form.data.per_page_options.filter((value) => value !== option);
    const perPage = options.includes(form.data.per_page) ? form.data.per_page : (options[0] ?? defaults.per_page);

    form.setData({ per_page: perPage, per_page_options: options });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    form.transform((data) => ({
      ...data,
      default_warehouse_id: data.default_warehouse_id === '' ? null : Number(data.default_warehouse_id)
    }));
    form.put(preferencesRoutes.update().url, { preserveScroll: true });
  };

  const reset = () => {
    router.delete(preferencesRoutes.reset().url, { preserveScroll: true });
  };

  return (
    <AppLayout title="Preferencias">
      <Head title="Preferencias" />
      <SettingsTabs />
      <form className="mx-auto max-w-3xl space-y-4" onSubmit={submit} noValidate>
        <Card title="Paginación de tablas">
          <p className="mb-4 text-sm text-[var(--muted)]">
            Elige cuántas filas mostrar por página y qué tamaños estarán disponibles en los selectores de las tablas.
          </p>
          <fieldset className="space-y-3">
            <legend className="mb-2 text-sm font-medium">Opciones disponibles</legend>
            <div className="flex flex-wrap gap-4">
              {ALL_OPTIONS.map((option) => (
                <label key={option} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    value={option}
                    checked={form.data.per_page_options.includes(option)}
                    onChange={(event) => toggleOption(option, event.target.checked)}
                  />
                  {option} filas
                </label>
              ))}
            </div>
            <FieldError id="preferences-options-error" message={form.errors.per_page_options} />
          </fieldset>

          <div className="mt-4 max-w-xs">
            <Label htmlFor="preferences-per-page">Filas por página predeterminadas</Label>
            <Select
              id="preferences-per-page"
              value={String(form.data.per_page)}
              onChange={(event) => form.setData('per_page', Number(event.target.value))}
              aria-invalid={!!form.errors.per_page}
              aria-describedby={form.errors.per_page ? 'preferences-per-page-error' : undefined}
            >
              {form.data.per_page_options.map((option) => (
                <option key={option} value={option}>
                  {option} filas
                </option>
              ))}
            </Select>
            <FieldError id="preferences-per-page-error" message={form.errors.per_page} />
          </div>
        </Card>

        <Card title="Visualización de tablas">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Densidad</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {densityOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer gap-3 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3 text-sm"
                >
                  <input
                    type="radio"
                    name="table_density"
                    value={option.value}
                    checked={form.data.table_density === option.value}
                    onChange={() => form.setData('table_density', option.value)}
                    className="mt-1"
                  />
                  <span>
                    <span className="block font-medium">{option.label}</span>
                    <span className="block text-[var(--muted)]">{option.description}</span>
                  </span>
                </label>
              ))}
            </div>
            <FieldError id="preferences-density-error" message={form.errors.table_density} />
          </fieldset>
        </Card>

        <Card title="Valores predeterminados">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="preferences-warehouse">Almacén por defecto</Label>
              <Select
                id="preferences-warehouse"
                value={form.data.default_warehouse_id}
                onChange={(event) => form.setData('default_warehouse_id', event.target.value)}
                aria-invalid={!!form.errors.default_warehouse_id}
                aria-describedby={form.errors.default_warehouse_id ? 'preferences-warehouse-error' : undefined}
              >
                <option value="">Sin preferencia</option>
                {warehouses.map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </option>
                ))}
              </Select>
              <p className="mt-1 text-sm text-[var(--muted)]">Se preselecciona al crear una venta o una compra.</p>
              <FieldError id="preferences-warehouse-error" message={form.errors.default_warehouse_id} />
            </div>
            <div>
              <Label htmlFor="preferences-home">Página de inicio</Label>
              <Select
                id="preferences-home"
                value={form.data.home_route}
                onChange={(event) => form.setData('home_route', event.target.value)}
                aria-invalid={!!form.errors.home_route}
                aria-describedby={form.errors.home_route ? 'preferences-home-error' : undefined}
              >
                {homeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
              <p className="mt-1 text-sm text-[var(--muted)]">A dónde ir después de iniciar sesión.</p>
              <FieldError id="preferences-home-error" message={form.errors.home_route} />
            </div>
          </div>

          <div className="mt-4">
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.data.remember_filters}
                onChange={(event) => form.setData('remember_filters', event.target.checked)}
                className="mt-1"
              />
              <span>
                <span className="block font-medium">Recordar los últimos filtros</span>
                <span className="block text-[var(--muted)]">
                  Al volver a una tabla se aplican los filtros de la última búsqueda. Usa “Limpiar” para quitarlos.
                </span>
              </span>
            </label>
            <FieldError id="preferences-remember-error" message={form.errors.remember_filters} />
          </div>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={form.processing}>
            Guardar preferencias
          </Button>
          <Button type="button" variant="ghost" onClick={reset}>
            Restablecer valores por defecto
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
