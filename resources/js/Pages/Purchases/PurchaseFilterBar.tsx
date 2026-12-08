import { router, useForm } from '@inertiajs/react';
import type { Option } from '@/Components/Catalog/types';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { purchaseStatusOptions } from '@/Components/Phase4/format';
import type { PurchaseFilters } from '@/Components/Phase4/types';
import purchaseRoutes from '@/routes/purchases';

type Props = {
  filters: PurchaseFilters;
  suppliers: Option[];
};

export function PurchaseFilterBar({ filters, suppliers }: Props) {
  const form = useForm({
    q: filters.q ?? '',
    status: filters.status ?? '',
    supplier_id: filters.supplier_id ?? ''
  });
  const apply = () => {
    router.visit(purchaseRoutes.index(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply}>
      <TextField
        field="purchase-q"
        label="Buscar"
        value={form.data.q}
        onChange={(value) => form.setData('q', value)}
        placeholder="Número, factura o proveedor"
      />
      <SelectField
        field="purchase-status"
        label="Estado"
        value={form.data.status}
        options={purchaseStatusOptions}
        onChange={(value) => form.setData('status', value)}
      />
      <SelectField
        field="purchase-supplier"
        label="Proveedor"
        value={form.data.supplier_id}
        options={[
          { value: '', label: 'Todos' },
          ...suppliers.map((item) => ({ value: String(item.id), label: item.name }))
        ]}
        onChange={(value) => form.setData('supplier_id', value)}
      />
    </FilterForm>
  );
}
