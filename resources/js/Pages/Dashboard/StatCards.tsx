import { Archive, CreditCard, FileBarChart, Package, ShoppingBag, ShoppingCart, Users } from 'lucide-react';
import { formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import type { DashboardCards } from './types';

type Stat = {
  label: string;
  value: string;
  hint?: string;
  icon: typeof ShoppingBag;
};

export function StatCards({ cards }: { cards: DashboardCards }) {
  const stats: Stat[] = [
    {
      label: 'Ventas de hoy',
      value: formatMoney(cards.sales_today.total),
      hint: `${cards.sales_today.count} ventas`,
      icon: ShoppingBag
    },
    {
      label: 'Ventas del mes',
      value: formatMoney(cards.sales_month.total),
      hint: `${cards.sales_month.count} ventas`,
      icon: FileBarChart
    },
    { label: 'Ingresos del período', value: formatMoney(cards.income), icon: CreditCard },
    { label: 'Egresos del período', value: formatMoney(cards.expenses), icon: ShoppingCart },
    {
      label: 'Productos',
      value: String(cards.products.total),
      hint: `${cards.products.low_stock} con stock bajo`,
      icon: Package
    },
    { label: 'Clientes registrados', value: String(cards.customers), icon: Users },
    {
      label: 'Créditos pendientes',
      value: String(cards.credits.pending),
      hint: `${cards.credits.overdue} cuotas vencidas`,
      icon: Archive
    },
    {
      label: 'Cuentas por cobrar',
      value: formatMoney(cards.credits.receivable),
      hint: `${cards.products.out_of_stock} productos agotados`,
      icon: CreditCard
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, hint, icon: Icon }) => (
        <Card key={label}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-[var(--muted)]">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{value}</p>
              {hint ? <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p> : null}
            </div>
            <Icon className="h-5 w-5 text-[var(--muted)]" aria-hidden="true" />
          </div>
        </Card>
      ))}
    </div>
  );
}
