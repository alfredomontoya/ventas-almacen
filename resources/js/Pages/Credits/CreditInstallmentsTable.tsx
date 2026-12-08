import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { Badge } from '@/Components/Phase4/Badge';
import { formatDate, formatMoney } from '@/Components/Phase4/format';
import { installmentStatusLabel, installmentStatusTone } from './format';
import type { CreditInstallmentRecord } from './types';

const columns: CatalogColumn<CreditInstallmentRecord>[] = [
  { key: 'due_date', label: 'Vencimiento', render: (row) => formatDate(row.due_date) },
  { key: 'principal', label: 'Capital', render: (row) => formatMoney(row.principal_amount) },
  { key: 'interest', label: 'Interés', render: (row) => formatMoney(row.interest_amount) },
  { key: 'total', label: 'Cuota', render: (row) => formatMoney(row.total_amount) },
  { key: 'paid', label: 'Pagado', render: (row) => formatMoney(row.paid_amount) },
  { key: 'balance', label: 'Saldo', render: (row) => formatMoney(row.balance) },
  {
    key: 'status',
    label: 'Estado',
    render: (row) => <Badge tone={installmentStatusTone(row.status)}>{installmentStatusLabel(row.status)}</Badge>
  }
];

export function CreditInstallmentsTable({ rows }: { rows: CreditInstallmentRecord[] }) {
  return (
    <CatalogTable
      caption="Cronograma de amortización"
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      rowHeader={(row) => <span className="font-medium">Cuota {row.number}</span>}
    />
  );
}
