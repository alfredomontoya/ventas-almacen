import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { Badge } from '@/Components/Phase4/Badge';
import { formatDateTime, formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { paymentMethodLabel, paymentRecordLabel, paymentRecordTone } from './format';
import type { SalePayment } from './types';

type Props = {
  payments: SalePayment[];
  canConfirm: boolean;
  canReverse: boolean;
  onConfirm: (payment: SalePayment) => void;
  onReverse: (payment: SalePayment) => void;
};

const columns: CatalogColumn<SalePayment>[] = [
  { key: 'amount', label: 'Monto', render: (payment) => formatMoney(payment.amount) },
  { key: 'reference', label: 'Referencia', render: (payment) => payment.reference ?? '-' },
  {
    key: 'status',
    label: 'Estado',
    render: (payment) => <Badge tone={paymentRecordTone(payment.status)}>{paymentRecordLabel(payment.status)}</Badge>
  },
  { key: 'paid_at', label: 'Fecha', render: (payment) => formatDateTime(payment.paid_at) }
];

function Actions({ payment, props }: { payment: SalePayment; props: Props }) {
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

export function SalePaymentsTable(props: Props) {
  return (
    <CatalogTable
      caption="Pagos de la venta"
      columns={columns}
      rows={props.payments}
      rowKey={(payment) => payment.id}
      rowHeader={(payment) => <span className="font-medium">{paymentMethodLabel(payment.method)}</span>}
      actions={(payment) => <Actions payment={payment} props={props} />}
    />
  );
}
