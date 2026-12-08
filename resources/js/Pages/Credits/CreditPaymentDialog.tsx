import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { Dialog } from '@/Components/Common/Dialog';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import credits from '@/routes/credits';
import type { CreditDetailRecord, CreditPaymentFormValues } from './types';

type Props = {
  credit: CreditDetailRecord;
  open: boolean;
  onClose: () => void;
};

const methods = [
  { value: 'cash', label: 'Efectivo' },
  { value: 'qr', label: 'QR' }
];

export function CreditPaymentDialog({ credit, open, onClose }: Props) {
  const form = useForm<CreditPaymentFormValues>({
    method: 'cash',
    amount: '',
    reference: '',
    notes: ''
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    form.post(credits.payments.store(credit.id).url, {
      preserveScroll: true,
      onSuccess: () => {
        form.reset();
        onClose();
      }
    });
  };

  return (
    <Dialog open={open} onClose={onClose} title="Registrar pago">
      <form className="space-y-3" onSubmit={submit} noValidate>
        <FormErrorSummary errors={form.errors} />
        <p className="text-sm text-[var(--muted)]">
          Saldo pendiente: <span className="font-medium text-[var(--text)]">{formatMoney(credit.balance)}</span>
        </p>
        <SelectField
          field="credit-payment-method"
          label="Método"
          value={form.data.method}
          options={methods}
          onChange={(value) => form.setData('method', value === 'qr' ? 'qr' : 'cash')}
          error={form.errors.method}
        />
        <TextField
          field="credit-payment-amount"
          label="Monto (Bs)"
          type="number"
          min="0.01"
          step="0.01"
          value={form.data.amount}
          onChange={(value) => form.setData('amount', value)}
          error={form.errors.amount}
          required
        />
        <TextField
          field="credit-payment-reference"
          label="Referencia"
          value={form.data.reference}
          onChange={(value) => form.setData('reference', value)}
          error={form.errors.reference}
          required={form.data.method === 'qr'}
        />
        <TextField
          field="credit-payment-notes"
          label="Notas"
          value={form.data.notes}
          onChange={(value) => form.setData('notes', value)}
          error={form.errors.notes}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={form.processing}>
            Registrar pago
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
