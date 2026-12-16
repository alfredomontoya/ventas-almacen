export type PaginationLink = { url: string | null; label: string; active: boolean };

export type Paginated<T> = {
  data: T[];
  links: PaginationLink[];
  current_page: number;
  last_page: number;
  per_page: number;
  from: number | null;
  to: number | null;
  total: number;
  path: string;
  first_page_url: string | null;
  last_page_url: string | null;
  next_page_url: string | null;
  prev_page_url: string | null;
};

export type TableDensity = 'comfortable' | 'compact';

export type UserPreferences = {
  per_page: number;
  per_page_options: number[];
  table_density: TableDensity;
  default_warehouse_id: number | null;
  home_route: string;
  remember_filters: boolean;
  filters?: Record<string, { q: string; active: string | null; category_id: string | null }>;
};

export type PageProps = {
  appName: string;
  auth: {
    user: {
      id: number;
      name: string;
      username: string;
      email: string;
      theme: 'light' | 'dark' | 'system';
      roles: string[];
      permissions: string[];
    } | null;
  };
  flash: { success?: string | null; error?: string | null };
  errors: Record<string, string>;
  preferences?: UserPreferences | null;
};
