import { Head } from '@inertiajs/react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { formatDate, formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { CreditInstallmentsTable } from './CreditInstallmentsTable';
import { creditFrequencyLabel, creditStatusLabel } from './format';
import type { CreditDetailRecord } from './types';

type Props = {
  credit: CreditDetailRecord;
  company: {
    name: string;
    nit: string | null;
    address: string | null;
    phone: string | null;
  };
};

export default function CreditsPrint({ credit, company }: Props) {
  return (
    <AppLayout title={`Cronograma ${credit.number}`}>
      <Head title={`Cronograma ${credit.number}`} />
      <div className="space-y-4">
        <div className="flex flex-wrap justify-end gap-2 print:hidden">
          <Button onClick={() => window.print()}>Imprimir</Button>
          <Button variant="ghost" onClick={() => window.history.back()}>
            Volver
          </Button>
        </div>
        <Card>
          <header className="mb-4 border-b border-[var(--border)] pb-3 text-center">
            <h1 className="text-lg font-semibold">{company.name}</h1>
            {company.nit ? <p className="text-sm">NIT: {company.nit}</p> : null}
            {company.address ? <p className="text-sm">{company.address}</p> : null}
            {company.phone ? <p className="text-sm">Tel: {company.phone}</p> : null}
          </header>
          <h2 className="mb-2 text-base font-semibold">Cronograma de pagos {credit.number}</h2>
          <dl className="mb-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--muted)]">Cliente</dt>
              <dd className="font-medium">{credit.customer_name ?? '-'}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Venta</dt>
              <dd className="font-medium">{credit.sale_number ?? '-'}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Estado</dt>
              <dd className="font-medium">{creditStatusLabel(credit.status)}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Frecuencia</dt>
              <dd className="font-medium">{creditFrequencyLabel(credit.frequency)}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Cuotas</dt>
              <dd className="font-medium">{credit.installments_count}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Primer vencimiento</dt>
              <dd className="font-medium">{formatDate(credit.first_due_date)}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Capital financiado</dt>
              <dd className="font-medium">{formatMoney(credit.principal_amount)}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Interés total</dt>
              <dd className="font-medium">{formatMoney(credit.interest_total)}</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--muted)]">Total a pagar</dt>
              <dd className="font-medium">{formatMoney(credit.total_amount)}</dd>
            </div>
          </dl>
          <CreditInstallmentsTable rows={credit.installments} />
        </Card>
      </div>
    </AppLayout>
  );
}
