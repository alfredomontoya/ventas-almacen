export type DashboardFilters = {
  from: string;
  to: string;
};

export type SalesCard = {
  count: number;
  total: string;
};

export type DashboardCards = {
  sales_today: SalesCard;
  sales_month: SalesCard;
  income: string;
  expenses: string;
  products: { total: number; low_stock: number; out_of_stock: number };
  customers: number;
  credits: { pending: number; overdue: number; receivable: string };
};

export type DailyPoint = {
  date: string;
  label: string;
  sales: number;
  income: number;
  expenses: number;
};

export type MonthlyPoint = {
  month: string;
  label: string;
  sales: number;
  income: number;
  expenses: number;
};

export type ChartItem = {
  name: string;
  quantity: number;
  total: string;
};

export type DashboardCharts = {
  daily: DailyPoint[];
  monthly: MonthlyPoint[];
  top_products: ChartItem[];
  categories: ChartItem[];
};
