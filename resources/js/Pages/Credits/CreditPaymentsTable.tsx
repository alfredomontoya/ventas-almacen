import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { Badge } from '@/Components/Phase4/Badge';
import { formatDateTime, formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { creditMethodLabel, creditPaymentStatusLabel, creditPaymentStatusTone } from './format';
import type { CreditPaymentRecord } from './types';

type Props = {
  payments: CreditPaymentRecord[];
  canConfirm: boolean;
  canReverse: boolean;
  onConfirm: (payment: CreditPaymentRecord) => void;
  onReverse: (payment: CreditPaymentRecord) => void;
};

const columns: CatalogColumn<CreditPaymentRecord>[] = [
  { key: 'amount', label: 'Monto', render: (payment) => formatMoney(payment.amount) },
  { key: 'reference', label: 'Referencia', render: (payment) => payment.reference ?? '-' },
  {
    key: 'status',
    label: 'Estado',
    render: (payment) => (
      <Badge tone={creditPaymentStatusTone(payment.status)}>{creditPaymentStatusLabel(payment.status)}</Badge>
    )
  },
  { key: 'paid_at', label: 'Fecha', render: (payment) => formatDateTime(payment.paid_at) },
  { key: 'user', label: 'Registrado por', render: (payment) => payment.user_name ?? '-' }
];

function Actions({ payment, props }: { payment: CreditPaymentRecord; props: Props }) {
  if (payment.status === 'pending' && props.canConfirm) {
    return (
      <Button variant="ghost" onClick={() => props.onConfirm(payment)}>
        Confirmar pago
      </Button>
    );
  }

  if (payment.status === 'confirmed' && props.canReverse) {
    return (
      <Button variant="danger" onClick={() => props.onReverse(payment)}>
        Reversar
      </Button>
    );
  }

  return <span className="text-sm text-[var(--muted)]">-</span>;
}

export function CreditPaymentsTable(props: Props) {
  return (
    <CatalogTable
      caption="Pagos del crédito"
      columns={columns}
      rows={props.payments}
      rowKey={(payment) => payment.id}
      rowHeader={(payment) => <span className="font-medium">{creditMethodLabel(payment.method)}</span>}
      actions={(payment) => <Actions payment={payment} props={props} />}
    />
  );
}
