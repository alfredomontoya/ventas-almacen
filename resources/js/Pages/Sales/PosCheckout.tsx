import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { PosPayment } from './PosPayment';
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
  processing: boolean;
  disabled: boolean;
  onMethodChange: (method: PaymentMethod) => void;
  onCashChange: (value: string) => void;
  onQrChange: (value: string) => void;
  onReferenceChange: (value: string) => void;
  onAmountTenderedChange: (value: string) => void;
};

export function PosCheckout(props: Props) {
  return (
    <Card title="Pago">
      <PosPayment
        method={props.method}
        total={props.total}
        totalLabel={props.totalLabel}
        cash={props.cash}
        qr={props.qr}
        reference={props.reference}
        amountTendered={props.amountTendered}
        config={props.config}
        errors={props.errors}
        onMethodChange={props.onMethodChange}
        onCashChange={props.onCashChange}
        onQrChange={props.onQrChange}
        onReferenceChange={props.onReferenceChange}
        onAmountTenderedChange={props.onAmountTenderedChange}
      />
      <Button type="submit" className="mt-4 w-full" disabled={props.processing || props.disabled}>
        Registrar venta
      </Button>
    </Card>
  );
}
