import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { Dialog } from '@/Components/Common/Dialog';
import { TextField } from '@/Components/Phase4/FormFields';
import type { InventoryRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import adjustments from '@/routes/inventory/adjustments';

type FormProps = {
  record: InventoryRecord;
  onSuccess: () => void;
  onCancel: () => void;
};

type Values = {
  product_id: string;
  warehouse_id: string;
  quantity: string;
  notes: string;
};

type Form = ReturnType<typeof useForm<Values>>;

function AdjustmentFields({ form, record }: { form: Form; record: InventoryRecord }) {
  return (
    <>
      <p className="text-sm text-[var(--muted)]">
        {record.product_name} · {record.warehouse_name} · Stock actual: {record.quantity}
      </p>
      <TextField
        field="quantity"
        label="Cantidad (positiva o negativa)"
        type="number"
        step="1"
        value={form.data.quantity}
        onChange={(value) => form.setData('quantity', value)}
        error={form.errors.quantity}
        placeholder="Ej. 5 o -3"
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

function AdjustmentForm({ record, onSuccess, onCancel }: FormProps) {
  const form = useForm<Values>({
    product_id: String(record.product_id),
    warehouse_id: String(record.warehouse_id),
    quantity: '',
    notes: ''
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    form.submit(adjustments.store(), { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <input type="hidden" id="field-product_id" value={form.data.product_id} readOnly />
      <input type="hidden" id="field-warehouse_id" value={form.data.warehouse_id} readOnly />
      <AdjustmentFields form={form} record={record} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={form.processing}>
          Guardar ajuste
        </Button>
      </div>
    </form>
  );
}

export function AdjustmentDialog({ item, onClose }: { item: InventoryRecord | null; onClose: () => void }) {
  return (
    <Dialog open={item !== null} onClose={onClose} title="Ajuste de inventario">
      {item && <AdjustmentForm key={item.id} record={item} onSuccess={onClose} onCancel={onClose} />}
    </Dialog>
  );
}
