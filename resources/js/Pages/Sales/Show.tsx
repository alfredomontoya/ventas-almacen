import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { useCan } from '@/Lib/can';
import credits from '@/routes/credits';
import payments from '@/routes/payments';
import sales from '@/routes/sales';
import { SaleDetailsTable } from './SaleDetailsTable';
import { SalePaymentsTable } from './SalePaymentsTable';
import { SalesTabs } from './SalesTabs';
import { SaleSummary } from './SaleSummary';
import type { SaleDetailRecord, SalePayment } from './types';

type Props = { sale: SaleDetailRecord };

type PaymentAction = { payment: SalePayment; action: 'confirm' | 'reverse' };

export default function SalesShow({ sale }: Props) {
  const can = useCan();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [paymentAction, setPaymentAction] = useState<PaymentAction | null>(null);
  const closeCancel = () => setCancelOpen(false);
  const closePayment = () => setPaymentAction(null);
  const cancel = () => {
    router.patch(sales.cancel(sale.id), {}, { preserveScroll: true, onFinish: closeCancel });
  };
  const runPayment = () => {
    if (!paymentAction) return;
    const route = paymentAction.action === 'confirm' ? payments.confirm : payments.reverse;
    router.patch(route(paymentAction.payment.id), {}, { preserveScroll: true, onFinish: closePayment });
  };
  const paymentTitle = paymentAction?.action === 'reverse' ? 'Reversar pago' : 'Confirmar pago';
  const paymentMessage =
    paymentAction?.action === 'reverse'
      ? '¿Reversar este pago? La venta quedará con saldo pendiente.'
      : '¿Confirmar que el pago fue acreditado? Esta acción no se puede deshacer.';

  return (
    <AppLayout title={`Venta ${sale.number}`}>
      <Head title={`Venta ${sale.number}`} />
      <SalesTabs />
      <div className="space-y-4">
        <Card title="Cabecera">
          <SaleSummary sale={sale} />
          <div className="mt-4 flex flex-wrap gap-2">
            <ActionLink href={sales.index()}>Volver</ActionLink>
            <ActionLink href={sales.receipt(sale.id)}>Comprobante</ActionLink>
            {sale.credit ? <ActionLink href={credits.show(sale.credit.id)}>Ver crédito</ActionLink> : null}
            {sale.status === 'confirmed' && can('sales.cancel') && (
              <Button variant="danger" onClick={() => setCancelOpen(true)}>
                Anular venta
              </Button>
            )}
          </div>
        </Card>
        <Card title="Detalle">
          <SaleDetailsTable details={sale.details} />
        </Card>
        <Card title="Pagos">
          <SalePaymentsTable
            payments={sale.payments}
            canConfirm={can('payments.confirm')}
            canReverse={can('payments.reverse')}
            onConfirm={(payment) => setPaymentAction({ payment, action: 'confirm' })}
            onReverse={(payment) => setPaymentAction({ payment, action: 'reverse' })}
          />
        </Card>
      </div>
      <ConfirmDialog
        open={cancelOpen}
        onClose={closeCancel}
        onConfirm={cancel}
        title="Anular venta"
        message={`¿Anular la venta "${sale.number}"? Se restituirá el stock de los productos y combos.`}
      />
      <ConfirmDialog
        open={paymentAction !== null}
        onClose={closePayment}
        onConfirm={runPayment}
        title={paymentTitle}
        message={paymentMessage}
      />
    </AppLayout>
  );
}
