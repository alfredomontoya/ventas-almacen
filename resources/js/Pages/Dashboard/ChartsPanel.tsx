import { Card } from '@/Components/ui/Card';
import {
  CategorySalesChart,
  DailySalesChart,
  MonthlyComparisonChart,
  MonthlySalesChart,
  TopProductsChart
} from './Charts';
import type { DashboardCharts } from './types';

export default function ChartsPanel({ charts }: { charts: DashboardCharts }) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="xl:col-span-2">
        <Card title="Ventas diarias">
          <DailySalesChart data={charts.daily} />
        </Card>
      </div>
      <Card title="Ventas mensuales">
        <MonthlySalesChart data={charts.monthly} />
      </Card>
      <Card title="Ingresos vs egresos">
        <MonthlyComparisonChart data={charts.monthly} />
      </Card>
      <Card title="Productos más vendidos">
        <TopProductsChart data={charts.top_products} />
      </Card>
      <Card title="Ventas por categoría">
        <CategorySalesChart data={charts.categories} />
      </Card>
    </div>
  );
}
