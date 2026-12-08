import { Head } from '@inertiajs/react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Pagination } from '@/Components/Common/Pagination';
import { ActionLink } from '@/Components/Phase4/ActionLink';
import { Card } from '@/Components/ui/Card';
import type { Paginated } from '@/Types/app';
import credits from '@/routes/credits';
import { CreditAlertsPanel } from './CreditAlerts';
import { CreditFilters } from './CreditFilters';
import { CreditList } from './CreditList';
import type { CreditAlerts, CreditFilters as Filters, CreditRecord } from './types';

type Props = {
  credits: Paginated<CreditRecord>;
  filters: Filters;
  alerts: CreditAlerts;
};

export default function CreditsIndex({ credits: page, filters, alerts }: Props) {
  return (
    <AppLayout title="Créditos">
      <Head title="Créditos" />
      <div className="space-y-4">
        <div className="flex flex-wrap justify-end">
          <ActionLink href={credits.report()}>Reporte de cartera</ActionLink>
        </div>
        <CreditAlertsPanel alerts={alerts} />
        <Card title="Filtros">
          <CreditFilters filters={filters} />
        </Card>
        <Card title="Créditos">
          <CreditList records={page.data} indexRoute={credits.index} />
          <Pagination records={page} indexRoute={credits.index} />
        </Card>
      </div>
    </AppLayout>
  );
}
