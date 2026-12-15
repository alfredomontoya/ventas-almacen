import { router, useForm } from '@inertiajs/react';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import credits from '@/routes/credits';
import { creditStatusOptions } from './format';
import type { CreditFilters as Filters } from './types';

export function CreditFilters({ filters }: { filters: Filters }) {
  const form = useForm({
    q: filters.q ?? '',
    status: filters.status ?? '',
    from: filters.from ?? '',
    to: filters.to ?? ''
  });

  const apply = () => {
    router.visit(credits.index(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply}>
      <TextField field="q" label="Buscar" value={form.data.q} onChange={(value) => form.setData('q', value)} />
      <SelectField
        field="status"
        label="Estado"
        value={form.data.status}
        options={creditStatusOptions}
        onChange={(value) => form.setData('status', value)}
      />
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
      <button
        type="submit"
        className="rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)]"
      >
        Filtrar
      </button>
    </FilterForm>
  );
}
