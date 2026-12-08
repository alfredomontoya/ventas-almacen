import { router, useForm } from '@inertiajs/react';
import type { Option } from '@/Components/Catalog/types';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { toSelectOptions } from '@/Components/Phase4/format';
import type { InventoryFilters } from '@/Components/Phase4/types';
import inventoryRoutes from '@/routes/inventory';

type Props = {
  filters: InventoryFilters;
  warehouses: Option[];
};

const lowStockOptions = [
  { value: '', label: 'Todos' },
  { value: '1', label: 'Solo stock bajo' }
];

export function InventoryFilterBar({ filters, warehouses }: Props) {
  const form = useForm({
    q: filters.q ?? '',
    warehouse_id: filters.warehouse_id ?? '',
    low_stock: filters.low_stock ?? ''
  });
  const apply = () => {
    router.visit(inventoryRoutes.index(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply}>
      <TextField
        field="inventory-q"
        label="Buscar"
        value={form.data.q}
        onChange={(value) => form.setData('q', value)}
        placeholder="Producto o SKU"
      />
      <SelectField
        field="inventory-warehouse"
        label="Almacén"
        value={form.data.warehouse_id}
        options={[{ value: '', label: 'Todos' }, ...toSelectOptions(warehouses)]}
        onChange={(value) => form.setData('warehouse_id', value)}
      />
      <SelectField
        field="inventory-low-stock"
        label="Stock"
        value={form.data.low_stock}
        options={lowStockOptions}
        onChange={(value) => form.setData('low_stock', value)}
      />
    </FilterForm>
  );
}
