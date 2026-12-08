import { FieldError } from '@/Components/Common/FieldError';
import { TextField } from '@/Components/Phase4/FormFields';
import { formatMoney, toNumber } from '@/Components/Phase4/format';
import { cashPortion, changeDue, qrPortion } from './posUtils';
import type { PaymentMethod, QrConfig } from './types';

type Props = {
  method: PaymentMethod;
  total: number;
  totalLabel?: string;
  cash: string;
  qr: string;
  reference: string;
  amountTendered: string;
  config: QrConfig;
  errors: Record<string, string>;
  onMethodChange: (method: PaymentMethod) => void;
  onCashChange: (value: string) => void;
  onQrChange: (value: string) => void;
  onReferenceChange: (value: string) => void;
  onAmountTenderedChange: (value: string) => void;
};

const methods: { value: PaymentMethod; label: string }[] = [
  { value: 'cash', label: 'Efectivo' },
  { value: 'qr', label: 'QR' },
  { value: 'mixed', label: 'Pago mixto' }
];

function QrBox({ config }: { config: QrConfig }) {
  if (!config.image_url) {
    return (
      <p className="rounded-md border border-dashed border-[var(--border)] p-3 text-sm text-[var(--muted)]">
        El QR de pago aún no está configurado. Pide al administrador que lo registre en Configuración.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-md border border-[var(--border)] p-3">
      <img
        src={config.image_url}
        alt="Código QR para pago"
        width={128}
        height={128}
        className="h-32 w-32 object-contain"
      />
      <div className="text-sm">
        <p className="font-medium">Escanea el QR y registra la referencia.</p>
        {config.reference ? <p className="text-[var(--muted)]">Referencia: {config.reference}</p> : null}
        <p className="mt-1 text-[var(--muted)]">El pago quedará pendiente hasta su confirmación.</p>
      </div>
    </div>
  );
}

export function PosPayment(props: Props) {
  const cashPart = cashPortion(props.method, props.total, toNumber(props.cash));
  const qrPart = qrPortion(props.method, props.total, toNumber(props.qr));
  const mixedDiff = props.method === 'mixed' ? toNumber(props.cash) + toNumber(props.qr) - props.total : 0;
  const referenceField = props.method === 'mixed' ? 'payments.1.reference' : 'payments.0.reference';
  const referenceError =
    props.errors[referenceField] ?? props.errors['payments.0.reference'] ?? props.errors['payments.1.reference'];

  return (
    <div className="space-y-3">
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Forma de pago</legend>
        <div className="flex flex-wrap gap-2">
          {methods.map((item) => {
            const id = `payment-method-${item.value}`;

            return (
              <label
                key={item.value}
                htmlFor={id}
                className={`cursor-pointer rounded-md border px-3 py-2 text-sm ${
                  props.method === item.value ? 'border-[var(--primary)] font-medium' : 'border-[var(--border)]'
                }`}
              >
                <input
                  id={id}
                  type="radio"
                  name="payment_method"
                  value={item.value}
                  checked={props.method === item.value}
                  onChange={() => props.onMethodChange(item.value)}
                  className="mr-2"
                />
                {item.label}
              </label>
            );
          })}
        </div>
      </fieldset>
      {props.method === 'mixed' ? (
        <>
          <TextField
            field="payment-cash"
            label="Monto en efectivo (Bs)"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={props.cash}
            onChange={props.onCashChange}
          />
          <TextField
            field="payment-qr"
            label="Monto por QR (Bs)"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={props.qr}
            onChange={props.onQrChange}
          />
          {Math.abs(mixedDiff) >= 0.01 ? (
            <p role="alert" className="text-sm text-[var(--danger)]">
              La suma de los pagos debe ser igual al total. Diferencia: {formatMoney(Math.abs(mixedDiff))}
            </p>
          ) : null}
        </>
      ) : null}
      {props.method !== 'qr' ? (
        <TextField
          field="amount_tendered"
          label="Efectivo recibido (Bs)"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={props.amountTendered}
          onChange={props.onAmountTenderedChange}
          error={props.errors.amount_tendered}
        />
      ) : null}
      {props.method !== 'cash' ? (
        <>
          <QrBox config={props.config} />
          <TextField
            field={referenceField}
            label="Referencia del pago QR"
            value={props.reference}
            onChange={props.onReferenceChange}
            error={referenceError}
            autoComplete="off"
            required
          />
        </>
      ) : null}
      <div id="field-payments" tabIndex={-1}>
        <FieldError id="payments-error" message={props.errors.payments} />
      </div>
      <div className="space-y-1 border-t border-[var(--border)] pt-2 text-sm">
        <div className="flex justify-between">
          <span className="text-[var(--muted)]">{props.totalLabel ?? 'Total'}</span>
          <span className="font-medium">{formatMoney(props.total)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--muted)]">Efectivo</span>
          <span>{formatMoney(cashPart)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--muted)]">QR</span>
          <span>{formatMoney(qrPart)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--muted)]">Cambio</span>
          <span>{formatMoney(changeDue(props.method, props.total, props.amountTendered, props.cash))}</span>
        </div>
      </div>
    </div>
  );
}
