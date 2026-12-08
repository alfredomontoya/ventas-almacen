import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import type { PurchaseDetailRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { useCan } from '@/Lib/can';
import purchaseRoutes from '@/routes/purchases';
import { PurchaseDetailTable } from './PurchaseDetailTable';
import { PurchaseSummary } from './PurchaseSummary';

type Props = { purchase: PurchaseDetailRecord };

export default function PurchasesShow({ purchase }: Props) {
  const can = useCan();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const draft = purchase.status === 'draft';
  const closeConfirm = () => setConfirmOpen(false);
  const confirm = () => {
    router.patch(purchaseRoutes.confirm(purchase.id), {}, { preserveScroll: true, onFinish: closeConfirm });
  };

  return (
    <AppLayout title={`Compra ${purchase.number}`}>
      <Head title={`Compra ${purchase.number}`} />
      <div className="space-y-4">
        <Card title="Cabecera">
          <PurchaseSummary purchase={purchase} />
          <div className="mt-4 flex flex-wrap gap-2">
            <ActionLink href={purchaseRoutes.index()}>Volver</ActionLink>
            {draft && can('purchases.confirm') && <Button onClick={() => setConfirmOpen(true)}>Confirmar</Button>}
          </div>
        </Card>
        <Card title="Productos">
          <PurchaseDetailTable details={purchase.details} />
        </Card>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        onClose={closeConfirm}
        onConfirm={confirm}
        title="Confirmar compra"
        message={`¿Confirmar la compra "${purchase.number}"? Esta acción ingresará el stock.`}
      />
    </AppLayout>
  );
}
