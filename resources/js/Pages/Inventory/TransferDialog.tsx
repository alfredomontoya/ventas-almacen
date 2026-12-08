import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import type { Option } from '@/Components/Catalog/types';
import { Dialog } from '@/Components/Common/Dialog';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { toSelectOptions } from '@/Components/Phase4/format';
import type { InventoryRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import transfers from '@/routes/inventory/transfers';

type FormProps = {
  record: InventoryRecord;
  warehouses: Option[];
  onSuccess: () => void;
  onCancel: () => void;
};

type Values = {
  product_id: string;
  warehouse_id: string;
  destination_warehouse_id: string;
  quantity: string;
  notes: string;
};

type Form = ReturnType<typeof useForm<Values>>;

type FieldsProps = {
  form: Form;
  record: InventoryRecord;
  destinations: Option[];
};

function TransferFields({ form, record, destinations }: FieldsProps) {
  return (
    <>
      <p className="text-sm text-[var(--muted)]">
        {record.product_name} · Origen: {record.warehouse_name} · Stock actual: {record.quantity}
      </p>
      <SelectField
        field="destination_warehouse_id"
        label="Almacén destino"
        value={form.data.destination_warehouse_id}
        options={toSelectOptions(destinations)}
        onChange={(value) => form.setData('destination_warehouse_id', value)}
        error={form.errors.destination_warehouse_id}
        placeholder="Seleccione un almacén"
      />
      <TextField
        field="quantity"
        label="Cantidad"
        type="number"
        min="1"
        value={form.data.quantity}
        onChange={(value) => form.setData('quantity', value)}
        error={form.errors.quantity}
        required
      />
      <TextField
        field="notes"
        label="Notas"
        value={form.data.notes}
        onChange={(value) => form.setData('notes', value)}
        error={form.errors.notes}
      />
    </>
  );
}

function TransferForm({ record, warehouses, onSuccess, onCancel }: FormProps) {
  const form = useForm<Values>({
    product_id: String(record.product_id),
    warehouse_id: String(record.warehouse_id),
    destination_warehouse_id: '',
    quantity: '',
    notes: ''
  });
  const destinations = warehouses.filter((warehouse) => warehouse.id !== record.warehouse_id);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    form.submit(transfers.store(), { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <input type="hidden" id="field-product_id" value={form.data.product_id} readOnly />
      <input type="hidden" id="field-warehouse_id" value={form.data.warehouse_id} readOnly />
      <TransferFields form={form} record={record} destinations={destinations} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={form.processing}>
          Guardar transferencia
        </Button>
      </div>
    </form>
  );
}

type DialogProps = {
  item: InventoryRecord | null;
  warehouses: Option[];
  onClose: () => void;
};

export function TransferDialog({ item, warehouses, onClose }: DialogProps) {
  return (
    <Dialog open={item !== null} onClose={onClose} title="Transferencia entre almacenes">
      {item && (
        <TransferForm key={item.id} record={item} warehouses={warehouses} onSuccess={onClose} onCancel={onClose} />
      )}
    </Dialog>
  );
}
