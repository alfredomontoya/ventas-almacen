import { Head } from '@inertiajs/react';
import { Pagination } from '@/Components/Common/Pagination';
import AppLayout from '@/Components/Layouts/AppLayout';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';
import credits from '@/routes/credits';
import { CreditList } from './CreditList';
import { CreditReportFilters } from './ReportFilters';
import type { CreditFilters as Filters, CreditRecord, CreditReportTotals } from './types';

type Props = {
  credits: Paginated<CreditRecord>;
  filters: Filters;
  totals: CreditReportTotals;
};

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </Card>
  );
}

export default function CreditsReport({ credits: page, filters, totals }: Props) {
  return (
    <AppLayout title="Reporte de cartera">
      <Head title="Reporte de cartera" />
      <div className="space-y-4">
        <div className="flex flex-wrap justify-end">
          <ActionLink href={credits.index()}>Volver a créditos</ActionLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard label="Créditos vigentes" value={String(totals.credits_count)} />
          <SummaryCard label="Cartera pendiente" value={formatMoney(totals.portfolio)} />
          <SummaryCard
            label="Cuotas vencidas"
            value={`${totals.overdue_count} · ${formatMoney(totals.overdue_amount)}`}
          />
          <SummaryCard label="Pagos recibidos" value={formatMoney(totals.received)} />
        </div>
        <Card title="Filtros">
          <CreditReportFilters filters={filters} />
        </Card>
        <Card title="Créditos">
          <CreditList records={page.data} indexRoute={credits.report} />
          <Pagination records={page} indexRoute={credits.report} />
        </Card>
      </div>
    </AppLayout>
  );
}
