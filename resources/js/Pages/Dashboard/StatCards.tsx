import { Archive, CreditCard, FileBarChart, Package, ShoppingBag, ShoppingCart, Users } from 'lucide-react';
import { formatMoney } from '@/Components/Phase4/format';
import { Card } from '@/Components/ui/Card';
import type { DashboardCards } from './types';

type Stat = {
  label: string;
  value: string;
  hint?: string;
  icon: typeof ShoppingBag;
  accent?: boolean;
};

export function StatCards({ cards }: { cards: DashboardCards }) {
  const stats: Stat[] = [
    {
      label: 'Ventas de hoy',
      value: formatMoney(cards.sales_today.total),
      hint: `${cards.sales_today.count} ventas`,
      icon: ShoppingBag,
      accent: true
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
      {stats.map(({ label, value, hint, icon: Icon, accent }) => (
        <Card key={label}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[var(--muted)]">{label}</p>
              <p
                className={`mt-2 text-[26px] font-bold leading-tight tracking-tight ${accent ? 'text-[var(--primary)]' : 'text-[var(--text)]'}`}
              >
                {value}
              </p>
              {hint ? <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p> : null}
            </div>
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--panel-alt)] text-[var(--muted)]"
            >
              <Icon className="h-5 w-5" />
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
