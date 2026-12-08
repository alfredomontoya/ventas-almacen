import { router, useForm } from '@inertiajs/react';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import credits from '@/routes/credits';
import { creditStatusOptions } from './format';
import type { CreditFilters as Filters } from './types';

export function CreditReportFilters({ filters }: { filters: Filters }) {
  const form = useForm({
    status: filters.status ?? '',
    from: filters.from ?? '',
    to: filters.to ?? ''
  });

  const apply = () => {
    router.visit(credits.report(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply}>
      <SelectField
        field="report-status"
        label="Estado"
        value={form.data.status}
        options={creditStatusOptions}
        onChange={(value) => form.setData('status', value)}
      />
      <TextField
        field="report-from"
        label="Desde"
        type="date"
        value={form.data.from}
        onChange={(value) => form.setData('from', value)}
      />
      <TextField
        field="report-to"
        label="Hasta"
        type="date"
        value={form.data.to}
        onChange={(value) => form.setData('to', value)}
      />
    </FilterForm>
  );
}
