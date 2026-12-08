import { Head } from '@inertiajs/react';
import { lazy, Suspense } from 'react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import { DashboardFilters } from './DashboardFilters';
import { StatCards } from './StatCards';
import type { DashboardCards, DashboardCharts, DashboardFilters as Filters } from './types';

const ChartsPanel = lazy(() => import('./ChartsPanel'));

type Props = {
  cards: DashboardCards;
  charts: DashboardCharts;
  filters: Filters;
};

function ChartsSkeleton() {
  return (
    <div aria-busy="true" className="grid gap-4 xl:grid-cols-2">
      <p role="status" className="visually-hidden">
        Cargando gráficos…
      </p>
      <div
        aria-hidden="true"
        className="h-80 rounded-xl border border-[var(--border)] bg-[var(--panel)] motion-safe:animate-pulse xl:col-span-2"
      />
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          aria-hidden="true"
          className="h-80 rounded-xl border border-[var(--border)] bg-[var(--panel)] motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}

export default function Dashboard({ cards, charts, filters }: Props) {
  return (
    <AppLayout title="Dashboard">
      <Head title="Dashboard" />
      <div className="space-y-4">
        <Card title="Filtros por fecha">
          <DashboardFilters filters={filters} />
        </Card>
        <StatCards cards={cards} />
        <Suspense fallback={<ChartsSkeleton />}>
          <ChartsPanel charts={charts} />
        </Suspense>
      </div>
    </AppLayout>
  );
}
