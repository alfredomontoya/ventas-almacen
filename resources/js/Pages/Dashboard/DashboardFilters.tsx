import { router, useForm } from '@inertiajs/react';
import { TextField } from '@/Components/Phase4/FormFields';
import { Button } from '@/Components/ui/Button';
import { dashboard } from '@/routes';
import type { DashboardFilters as Filters } from './types';

export function DashboardFilters({ filters }: { filters: Filters }) {
  const form = useForm({ from: filters.from, to: filters.to });

  const apply = () => {
    router.visit(dashboard(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  const reset = () => {
    router.visit(dashboard(), {
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <form
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
    >
      <TextField
        field="from"
        label="Desde"
        type="date"
        value={form.data.from}
        onChange={(value) => form.setData('from', value)}
      />
      <TextField
        field="to"
        label="Hasta"
        type="date"
        value={form.data.to}
        onChange={(value) => form.setData('to', value)}
      />
      <div className="flex items-end gap-2">
        <Button type="submit">Filtrar</Button>
        <Button type="button" variant="ghost" onClick={reset}>
          Restablecer
        </Button>
      </div>
    </form>
  );
}
