import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { useCan } from '@/Lib/can';
import creditPayments from '@/routes/credit-payments';
import credits from '@/routes/credits';
import { CreditInstallmentsTable } from './CreditInstallmentsTable';
import { CreditPaymentDialog } from './CreditPaymentDialog';
import { CreditPaymentsTable } from './CreditPaymentsTable';
import { CreditSummary } from './CreditSummary';
import type { CreditDetailRecord, CreditPaymentRecord } from './types';

type Props = { credit: CreditDetailRecord };

type PaymentAction = { payment: CreditPaymentRecord; action: 'confirm' | 'reverse' };

export default function CreditsShow({ credit }: Props) {
  const can = useCan();
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentAction, setPaymentAction] = useState<PaymentAction | null>(null);
  const closePayment = () => setPaymentAction(null);
  const runPayment = () => {
    if (!paymentAction) return;
    const route = paymentAction.action === 'confirm' ? creditPayments.confirm : creditPayments.reverse;
    router.patch(route(paymentAction.payment.id), {}, { preserveScroll: true, onFinish: closePayment });
  };
  const canPay = can('credits.pay') && Number(credit.balance) > 0 && credit.status !== 'annulled';
  const paymentTitle = paymentAction?.action === 'reverse' ? 'Reversar pago' : 'Confirmar pago';
  const paymentMessage =
    paymentAction?.action === 'reverse'
      ? '¿Reversar este pago? El saldo del crédito se recalculará.'
      : '¿Confirmar que el pago fue acreditado? Esta acción no se puede deshacer.';

  return (
    <AppLayout title={`Crédito ${credit.number}`}>
      <Head title={`Crédito ${credit.number}`} />
      <div className="space-y-4">
        {credit.overdue_count > 0 ? (
          <p role="alert" className="rounded-md border border-[var(--danger)] p-3 text-sm text-[var(--danger)]">
            Este crédito tiene {credit.overdue_count} cuota(s) vencida(s).
          </p>
        ) : null}
        <Card title="Resumen">
          <CreditSummary credit={credit} />
          <div className="mt-4 flex flex-wrap gap-2">
            <ActionLink href={credits.index()}>Volver</ActionLink>
            <ActionLink href={credits.print(credit.id)}>Imprimir cronograma</ActionLink>
            {canPay ? <Button onClick={() => setPaymentOpen(true)}>Registrar pago</Button> : null}
          </div>
        </Card>
        <Card title="Cronograma de amortización">
          <CreditInstallmentsTable rows={credit.installments} />
        </Card>
        <Card title="Pagos">
          <CreditPaymentsTable
            payments={credit.payments}
            canConfirm={can('credits.confirm')}
            canReverse={can('credits.reverse')}
            onConfirm={(payment) => setPaymentAction({ payment, action: 'confirm' })}
            onReverse={(payment) => setPaymentAction({ payment, action: 'reverse' })}
          />
        </Card>
      </div>
      <CreditPaymentDialog credit={credit} open={paymentOpen} onClose={() => setPaymentOpen(false)} />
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
