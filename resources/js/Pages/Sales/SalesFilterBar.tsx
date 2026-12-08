import { router, useForm } from '@inertiajs/react';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import type { SaleFilters } from './types';
import sales from '@/routes/sales';

type Props = { filters: SaleFilters };

const statusOptions = [
  { value: '', label: 'Todos' },
  { value: 'confirmed', label: 'Confirmada' },
  { value: 'cancelled', label: 'Anulada' }
];

const paymentOptions = [
  { value: '', label: 'Todos' },
  { value: 'cash', label: 'Efectivo' },
  { value: 'qr', label: 'QR' },
  { value: 'mixed', label: 'Mixto' },
  { value: 'credit', label: 'Crédito' }
];

export function SalesFilterBar({ filters }: Props) {
  const form = useForm({
    q: filters.q ?? '',
    status: filters.status ?? '',
    payment_type: filters.payment_type ?? '',
    from: filters.from ?? '',
    to: filters.to ?? ''
  });
  const apply = () => {
    router.visit(sales.index(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply} columns={5}>
      <TextField
        field="sales-q"
        label="Buscar"
        value={form.data.q}
        onChange={(value) => form.setData('q', value)}
        placeholder="Número o cliente"
      />
      <SelectField
        field="sales-status"
        label="Estado"
        value={form.data.status}
        options={statusOptions}
        onChange={(value) => form.setData('status', value)}
      />
      <SelectField
        field="sales-payment"
        label="Pago"
        value={form.data.payment_type}
        options={paymentOptions}
        onChange={(value) => form.setData('payment_type', value)}
      />
      <TextField
        field="sales-from"
        label="Desde"
        type="date"
        value={form.data.from}
        onChange={(value) => form.setData('from', value)}
      />
      <TextField
        field="sales-to"
        label="Hasta"
        type="date"
        value={form.data.to}
        onChange={(value) => form.setData('to', value)}
      />
    </FilterForm>
  );
}
