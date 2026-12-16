import { Link, router, usePage } from '@inertiajs/react';
import {
  LayoutDashboard,
  Users,
  Shield,
  Building2,
  Briefcase,
  UserCog,
  Tags,
  CarFront,
  Package,
  Boxes,
  Wrench,
  Contact,
  Truck,
  Warehouse,
  ShoppingCart,
  ShoppingBag,
  Settings,
  Archive,
  History,
  CreditCard,
  FileBarChart,
  ChevronLeft,
  ChevronRight,
  LogOut,
  type LucideIcon
} from 'lucide-react';
import { useCan } from '@/Lib/can';
import { initials } from '@/Lib/initials';
import { logout } from '@/routes';
import type { PageProps } from '@/Types/app';
import type { RouteDefinition, RouteQueryOptions } from '@/wayfinder';
import areas from '@/routes/areas';
import brands from '@/routes/brands';
import categories from '@/routes/categories';
import combos from '@/routes/combos';
import credits from '@/routes/credits';
import customers from '@/routes/customers';
import { dashboard } from '@/routes';
import employees from '@/routes/employees';
import inventory from '@/routes/inventory';
import kardex from '@/routes/kardex';
import positions from '@/routes/positions';
import products from '@/routes/products';
import purchases from '@/routes/purchases';
import sales from '@/routes/sales';
import companyRoutes from '@/routes/settings/company';
import preferencesRoutes from '@/routes/settings/preferences';
import roles from '@/routes/roles';
import services from '@/routes/services';
import subcategories from '@/routes/subcategories';
import suppliers from '@/routes/suppliers';
import users from '@/routes/users';
import vehicleTypes from '@/routes/vehicle-types';
import warehouses from '@/routes/warehouses';

type RouteLink = (options?: RouteQueryOptions) => RouteDefinition<'get'>;
type NavCandidate = { perm?: string; route: RouteLink; primary?: boolean };
type NavItem = { route?: RouteLink; candidates?: NavCandidate[]; label: string; icon: LucideIcon; perm?: string };
type NavGroup = { label: string; items: NavItem[] };

const catalogCandidates: NavCandidate[] = [
  { perm: 'categories.view', route: categories.index },
  { perm: 'subcategories.view', route: subcategories.index },
  { perm: 'products.view', route: products.index }
];
const settingsCandidates: NavCandidate[] = [
  { route: preferencesRoutes.edit },
  { perm: 'settings.view', route: companyRoutes.edit }
];

const groups: NavGroup[] = [
  {
    label: 'General',
    items: [{ route: dashboard, label: 'Dashboard', icon: LayoutDashboard, perm: 'dashboard.view' }]
  },
  {
    label: 'Administración',
    items: [
      { route: users.index, label: 'Usuarios', icon: Users, perm: 'users.view' },
      { route: roles.index, label: 'Roles', icon: Shield, perm: 'roles.view' },
      { route: employees.index, label: 'Empleados', icon: UserCog, perm: 'employees.view' },
      { route: areas.index, label: 'Áreas', icon: Building2, perm: 'areas.view' },
      { route: positions.index, label: 'Puestos', icon: Briefcase, perm: 'positions.view' }
    ]
  },
  {
    label: 'Catálogo',
    items: [
      { label: 'Catálogo', icon: Package, candidates: catalogCandidates },
      { route: brands.index, label: 'Marcas', icon: Tags, perm: 'brands.view' },
      { route: vehicleTypes.index, label: 'Tipos de vehículo', icon: CarFront, perm: 'vehicle_types.view' },
      { route: combos.index, label: 'Combos', icon: Boxes, perm: 'combos.view' },
      { route: services.index, label: 'Servicios', icon: Wrench, perm: 'services.view' }
    ]
  },
  {
    label: 'Operación',
    items: [
      { route: customers.index, label: 'Clientes', icon: Contact, perm: 'customers.view' },
      { route: suppliers.index, label: 'Proveedores', icon: Truck, perm: 'suppliers.view' },
      { route: warehouses.index, label: 'Almacenes', icon: Warehouse, perm: 'warehouses.view' },
      { route: purchases.index, label: 'Compras', icon: ShoppingCart, perm: 'purchases.view' },
      {
        label: 'Ventas',
        icon: ShoppingBag,
        candidates: [
          { perm: 'sales.create', route: sales.pos, primary: true },
          { perm: 'sales.view', route: sales.index }
        ]
      },
      { route: credits.index, label: 'Créditos', icon: CreditCard, perm: 'credits.view' },
      { route: credits.report, label: 'Reporte créditos', icon: FileBarChart, perm: 'credits.report' },
      { route: inventory.index, label: 'Inventario', icon: Archive, perm: 'inventory.view' },
      { route: kardex.index, label: 'Kardex', icon: History, perm: 'kardex.view' }
    ]
  },
  { label: 'Sistema', items: [{ label: 'Configuración', icon: Settings, candidates: settingsCandidates }] }
];

type SidebarProps = {
  onNavigate?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  showCollapse?: boolean;
};

const appSlogan = 'Raíces firmes para hacer crecer tu negocio.';

export function SidebarContent({
  onNavigate,
  collapsed = false,
  onToggleCollapse,
  showCollapse = false
}: SidebarProps) {
  const can = useCan();
  const page = usePage<PageProps>();
  const url = String(page.url ?? '');
  const { auth, appName } = page.props;
  const user = auth.user;
  const matches = (target: string) => url === target || url.startsWith(`${target}/`) || url.startsWith(`${target}?`);

  const resolvedGroups = groups
    .map((group) => {
      const items = group.items.flatMap((item) => {
        const candidates = item.candidates ?? (item.route ? [{ perm: item.perm, route: item.route }] : []);
        const allowed = candidates.filter((candidate) => !candidate.perm || can(candidate.perm));
        if (allowed.length === 0) return [];
        const primary = allowed.find((candidate) => candidate.primary) ?? allowed[0];

        return [{ item, target: primary.route, activeUrls: allowed.map((candidate) => candidate.route().url) }];
      });
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className={`flex items-center gap-3 border-b border-[var(--border)] px-4 py-4 ${collapsed ? 'justify-center px-2' : ''}`}
      >
        <img
          src="/favicon.svg?v=3"
          alt=""
          className="h-9 w-9 shrink-0 rounded-lg object-contain"
          width={36}
          height={36}
          decoding="async"
        />
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-[var(--text)]">{appName}</p>
            <p className="truncate text-xs text-[var(--muted)]" title={appSlogan}>
              {appSlogan}
            </p>
          </div>
        )}
      </div>

      <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-5">
          {resolvedGroups.map((group) => (
            <li key={group.label}>
              {!collapsed ? (
                <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.08em] text-[var(--text-disabled)] uppercase">
                  {group.label}
                </p>
              ) : (
                <div className="mx-auto mb-2 h-px w-8 bg-[var(--border)]" aria-hidden="true" />
              )}
              <ul className="space-y-1">
                {group.items.map(({ item, target, activeUrls }) => {
                  const { label, icon: Icon } = item;
                  const active = activeUrls.some(matches);
                  return (
                    <li key={label}>
                      <Link
                        href={target()}
                        prefetch="hover"
                        cacheFor="10s"
                        onClick={onNavigate}
                        aria-current={active ? 'page' : undefined}
                        title={collapsed ? label : undefined}
                        className={[
                          'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150',
                          collapsed ? 'justify-center px-2' : '',
                          active
                            ? 'bg-[var(--primary)]/12 text-[var(--primary)]'
                            : 'text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]'
                        ].join(' ')}
                      >
                        <Icon
                          className={['h-5 w-5 shrink-0', active ? 'text-[var(--primary)]' : ''].join(' ')}
                          aria-hidden="true"
                        />
                        {!collapsed && <span className="truncate">{label}</span>}
                        {active && !collapsed && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-[var(--border)] p-3">
        {user && !collapsed && (
          <div className="mb-3 flex items-center gap-3 rounded-lg px-2 py-2">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--panel-alt)] text-xs font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
            >
              {initials(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[var(--text)]">{user.name}</p>
              <p className="truncate text-xs text-[var(--muted)]">{user.roles?.[0] ?? 'Usuario'}</p>
            </div>
          </div>
        )}
        {user && collapsed && (
          <div className="mb-3 flex justify-center">
            <span
              aria-hidden="true"
              title={user.name}
              className="grid h-9 w-9 place-items-center rounded-full bg-[var(--panel-alt)] text-xs font-semibold text-[var(--text)] ring-1 ring-[var(--border)]"
            >
              {initials(user.name)}
            </span>
          </div>
        )}
        {user && (
          <button
            type="button"
            onClick={() => router.post(logout().url)}
            title={collapsed ? 'Cerrar sesión' : undefined}
            className={[
              'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--danger)]',
              collapsed ? 'justify-center px-2' : ''
            ].join(' ')}
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>Cerrar sesión</span>}
          </button>
        )}
        {showCollapse && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expandir menú lateral' : 'Contraer menú lateral'}
            title={collapsed ? 'Expandir menú' : 'Contraer menú'}
            className={[
              'mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)]',
              collapsed ? 'justify-center px-2' : ''
            ].join(' ')}
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            )}
            {!collapsed && <span>Contraer menú</span>}
          </button>
        )}
      </div>
    </div>
  );
}
