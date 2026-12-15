import type { ReactNode } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { ChartItem, DailyPoint, MonthlyPoint } from './types';

const COLORS = [
  'var(--primary)',
  'var(--info)',
  'var(--ok)',
  'var(--warning)',
  'var(--danger)',
  'var(--muted)',
  'var(--text)',
  'var(--border)'
];

function money(value: number): string {
  return `Bs ${value.toFixed(2)}`;
}

function EmptyChart() {
  return <p className="py-10 text-center text-sm text-[var(--muted)]">Sin datos para el período.</p>;
}

type ChartTableProps = {
  caption: string;
  headers: string[];
  rows: (string | number)[][];
};

function ChartTable({ caption, headers, rows }: ChartTableProps) {
  return (
    <table className="visually-hidden">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} scope="col">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type ChartFigureProps = {
  label: string;
  children: ReactNode;
  table: ReactNode;
};

function ChartFigure({ label, children, table }: ChartFigureProps) {
  return (
    <figure className="m-0">
      <div aria-hidden="true">{children}</div>
      <figcaption className="visually-hidden">{label}</figcaption>
      {table}
    </figure>
  );
}

const gridStroke = 'var(--border)';
const tickColor = 'var(--muted)';

export function DailySalesChart({ data }: { data: DailyPoint[] }) {
  if (data.every((point) => point.sales === 0)) return <EmptyChart />;

  return (
    <ChartFigure
      label="Ventas diarias del período seleccionado"
      table={
        <ChartTable
          caption="Ventas diarias del período seleccionado"
          headers={['Fecha', 'Ventas']}
          rows={data.map((point) => [point.label, money(point.sales)])}
        />
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: tickColor }} minTickGap={16} />
          <YAxis tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(value) => money(Number(value))} />
          <Tooltip formatter={(value) => money(Number(value))} />
          <Line type="monotone" dataKey="sales" name="Ventas" stroke="var(--primary)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartFigure>
  );
}

export function MonthlySalesChart({ data }: { data: MonthlyPoint[] }) {
  if (data.every((point) => point.sales === 0)) return <EmptyChart />;

  return (
    <ChartFigure
      label="Ventas mensuales de los últimos doce meses"
      table={
        <ChartTable
          caption="Ventas mensuales de los últimos doce meses"
          headers={['Mes', 'Ventas']}
          rows={data.map((point) => [point.label, money(point.sales)])}
        />
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: tickColor }} />
          <YAxis tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(value) => money(Number(value))} />
          <Tooltip formatter={(value) => money(Number(value))} />
          <Bar dataKey="sales" name="Ventas" fill="var(--primary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  );
}

export function MonthlyComparisonChart({ data }: { data: MonthlyPoint[] }) {
  if (data.every((point) => point.income === 0 && point.expenses === 0)) return <EmptyChart />;

  return (
    <ChartFigure
      label="Comparación de ingresos y egresos mensuales"
      table={
        <ChartTable
          caption="Comparación de ingresos y egresos mensuales"
          headers={['Mes', 'Ingresos', 'Egresos']}
          rows={data.map((point) => [point.label, money(point.income), money(point.expenses)])}
        />
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: tickColor }} />
          <YAxis tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(value) => money(Number(value))} />
          <Tooltip formatter={(value) => money(Number(value))} />
          <Legend />
          <Bar dataKey="income" name="Ingresos" fill="var(--ok)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Egresos" fill="var(--danger)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  );
}

export function TopProductsChart({ data }: { data: ChartItem[] }) {
  if (data.length === 0) return <EmptyChart />;

  return (
    <ChartFigure
      label="Productos más vendidos en el período"
      table={
        <ChartTable
          caption="Productos más vendidos en el período"
          headers={['Producto', 'Unidades']}
          rows={data.map((item) => [item.name, item.quantity])}
        />
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis type="number" tick={{ fontSize: 12, fill: tickColor }} allowDecimals={false} />
          <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12, fill: tickColor }} />
          <Tooltip formatter={(value) => `${Number(value)} unidades`} />
          <Bar dataKey="quantity" name="Unidades" fill="var(--primary)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFigure>
  );
}

export function CategorySalesChart({ data }: { data: ChartItem[] }) {
  if (data.length === 0) return <EmptyChart />;

  const series = data.map((item) => ({ name: item.name, value: Number(item.total) }));

  return (
    <ChartFigure
      label="Ventas por categoría en el período"
      table={
        <ChartTable
          caption="Ventas por categoría en el período"
          headers={['Categoría', 'Total']}
          rows={data.map((item) => [item.name, money(Number(item.total))])}
        />
      }
    >
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Tooltip formatter={(value) => money(Number(value))} />
          <Legend />
          <Pie data={series} dataKey="value" nameKey="name" outerRadius={90} label={(entry) => entry.name}>
            {series.map((item, index) => (
              <Cell key={item.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartFigure>
  );
}
