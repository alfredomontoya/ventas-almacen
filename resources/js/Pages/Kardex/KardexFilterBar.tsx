import { router, useForm } from '@inertiajs/react';
import type { Option } from '@/Components/Catalog/types';
import { FilterForm } from '@/Components/Phase4/FilterForm';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { movementTypeOptions, toSelectOptions } from '@/Components/Phase4/format';
import type { KardexFilters } from '@/Components/Phase4/types';
import kardexRoutes from '@/routes/kardex';

type FiltersForm = ReturnType<
  typeof useForm<{
    product_id: string;
    warehouse_id: string;
    type: string;
    from: string;
    to: string;
  }>
>;

type Props = {
  filters: KardexFilters;
  products: Option[];
  warehouses: Option[];
};

type FieldsProps = {
  form: FiltersForm;
  products: Option[];
  warehouses: Option[];
};

function KardexSelectFields({ form, products, warehouses }: FieldsProps) {
  return (
    <>
      <SelectField
        field="kardex-product"
        label="Producto"
        value={form.data.product_id}
        options={[{ value: '', label: 'Todos' }, ...toSelectOptions(products)]}
        onChange={(value) => form.setData('product_id', value)}
      />
      <SelectField
        field="kardex-warehouse"
        label="Almacén"
        value={form.data.warehouse_id}
        options={[{ value: '', label: 'Todos' }, ...toSelectOptions(warehouses)]}
        onChange={(value) => form.setData('warehouse_id', value)}
      />
      <SelectField
        field="kardex-type"
        label="Tipo"
        value={form.data.type}
        options={movementTypeOptions}
        onChange={(value) => form.setData('type', value)}
      />
    </>
  );
}

function KardexDateFields({ form }: { form: FiltersForm }) {
  return (
    <>
      <TextField
        field="kardex-from"
        label="Desde"
        type="date"
        value={form.data.from}
        onChange={(value) => form.setData('from', value)}
      />
      <TextField
        field="kardex-to"
        label="Hasta"
        type="date"
        value={form.data.to}
        onChange={(value) => form.setData('to', value)}
      />
    </>
  );
}

function KardexFilterFields({ form, products, warehouses }: FieldsProps) {
  return (
    <>
      <KardexSelectFields form={form} products={products} warehouses={warehouses} />
      <KardexDateFields form={form} />
    </>
  );
}

export function KardexFilterBar({ filters, products, warehouses }: Props) {
  const form = useForm({
    product_id: filters.product_id ?? '',
    warehouse_id: filters.warehouse_id ?? '',
    type: filters.type ?? '',
    from: filters.from ?? '',
    to: filters.to ?? ''
  });
  const apply = () => {
    router.visit(kardexRoutes.index(), {
      data: form.data,
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  return (
    <FilterForm onSubmit={apply} columns={6}>
      <KardexFilterFields form={form} products={products} warehouses={warehouses} />
    </FilterForm>
  );
}
