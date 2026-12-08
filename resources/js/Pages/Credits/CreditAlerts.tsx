import { Link } from '@inertiajs/react';
import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { formatDate, formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import credits from '@/routes/credits';
import type { CreditAlertRecord, CreditAlerts } from './types';

const columns: CatalogColumn<CreditAlertRecord>[] = [
  { key: 'customer', label: 'Cliente', render: (row) => row.customer_name ?? '-' },
  { key: 'due', label: 'Vencimiento', render: (row) => formatDate(row.due_date) },
  { key: 'balance', label: 'Saldo', render: (row) => formatMoney(row.balance) }
];

function AlertTable({ caption, rows }: { caption: string; rows: CreditAlertRecord[] }) {
  return (
    <CatalogTable
      caption={caption}
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      rowHeader={(row) => (
        <Link href={credits.show(row.credit_id)} className="font-medium text-[var(--primary)]">
          {row.credit_number ?? `Crédito ${row.credit_id}`}
        </Link>
      )}
    />
  );
}

export function CreditAlertsPanel({ alerts }: { alerts: CreditAlerts }) {
  if (alerts.overdue.length === 0 && alerts.upcoming.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {alerts.overdue.length > 0 ? (
        <Card title={`Cuotas vencidas (${alerts.overdue.length})`}>
          <AlertTable caption="Cuotas vencidas" rows={alerts.overdue} />
        </Card>
      ) : null}
      {alerts.upcoming.length > 0 ? (
        <Card title={`Próximas a vencer (${alerts.upcoming.length})`}>
          <AlertTable caption="Cuotas próximas a vencer" rows={alerts.upcoming} />
        </Card>
      ) : null}
    </div>
  );
}
