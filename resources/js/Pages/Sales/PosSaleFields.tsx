import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { Card } from '@/Components/ui/Card';
import type { PosCustomer, PosFormValues, PosWarehouse } from './types';

type Props = {
  customers: PosCustomer[];
  warehouses: PosWarehouse[];
  values: PosFormValues;
  errors: Record<string, string>;
  onChange: (key: keyof PosFormValues, value: string) => void;
};

export function PosSaleFields({ customers, warehouses, values, errors, onChange }: Props) {
  return (
    <Card title="Datos de la venta">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          field="customer_id"
          label="Cliente"
          value={values.customer_id}
          options={[
            { value: '', label: 'Consumidor final' },
            ...customers.map((customer) => ({ value: String(customer.id), label: customer.name }))
          ]}
          onChange={(value) => onChange('customer_id', value)}
          error={errors.customer_id}
        />
        <SelectField
          field="warehouse_id"
          label="Almacén"
          value={values.warehouse_id}
          options={warehouses.map((warehouse) => ({ value: String(warehouse.id), label: warehouse.name }))}
          onChange={(value) => onChange('warehouse_id', value)}
          error={errors.warehouse_id}
        />
        <TextField
          field="sale_date"
          label="Fecha"
          type="date"
          value={values.sale_date}
          onChange={(value) => onChange('sale_date', value)}
          error={errors.sale_date}
          required
        />
        <TextField
          field="notes"
          label="Notas"
          value={values.notes}
          onChange={(value) => onChange('notes', value)}
          error={errors.notes}
        />
      </div>
    </Card>
  );
}
