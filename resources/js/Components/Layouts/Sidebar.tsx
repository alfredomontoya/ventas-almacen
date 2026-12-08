import { Link, usePage } from '@inertiajs/react';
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
  FileBarChart
} from 'lucide-react';
import { useCan } from '@/Lib/can';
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

type NavCandidate = {
  perm?: string;
  route: RouteLink;
};

type NavItem = {
  href?: string;
  route?: RouteLink;
  candidates?: NavCandidate[];
  label: string;
  icon: typeof Users;
  perm?: string;
};

const catalogCandidates: NavCandidate[] = [
  { perm: 'categories.view', route: categories.index },
  { perm: 'subcategories.view', route: subcategories.index },
  { perm: 'products.view', route: products.index }
];

const settingsCandidates: NavCandidate[] = [
  { route: preferencesRoutes.edit },
  { perm: 'settings.view', route: companyRoutes.edit }
];

const nav: NavItem[] = [
  { route: dashboard, label: 'Dashboard', icon: LayoutDashboard, perm: 'dashboard.view' },
  { route: users.index, label: 'Usuarios', icon: Users, perm: 'users.view' },
  { route: roles.index, label: 'Roles', icon: Shield, perm: 'roles.view' },
  { route: employees.index, label: 'Empleados', icon: UserCog, perm: 'employees.view' },
  { route: areas.index, label: 'Áreas', icon: Building2, perm: 'areas.view' },
  { route: positions.index, label: 'Puestos', icon: Briefcase, perm: 'positions.view' },
  { label: 'Catálogo', icon: Package, candidates: catalogCandidates },
  { route: brands.index, label: 'Marcas', icon: Tags, perm: 'brands.view' },
  { route: vehicleTypes.index, label: 'Tipos de vehículo', icon: CarFront, perm: 'vehicle_types.view' },
  { route: combos.index, label: 'Combos', icon: Boxes, perm: 'combos.view' },
  { route: services.index, label: 'Servicios', icon: Wrench, perm: 'services.view' },
  { route: customers.index, label: 'Clientes', icon: Contact, perm: 'customers.view' },
  { route: suppliers.index, label: 'Proveedores', icon: Truck, perm: 'suppliers.view' },
  { route: warehouses.index, label: 'Almacenes', icon: Warehouse, perm: 'warehouses.view' },
  { route: purchases.index, label: 'Compras', icon: ShoppingCart, perm: 'purchases.view' },
  { route: sales.pos, label: 'Nueva venta', icon: ShoppingBag, perm: 'sales.create' },
  { route: sales.index, label: 'Ventas', icon: ShoppingBag, perm: 'sales.view' },
  { route: credits.index, label: 'Créditos', icon: CreditCard, perm: 'credits.view' },
  { route: credits.report, label: 'Reporte créditos', icon: FileBarChart, perm: 'credits.report' },
  { route: inventory.index, label: 'Inventario', icon: Archive, perm: 'inventory.view' },
  { route: kardex.index, label: 'Kardex', icon: History, perm: 'kardex.view' },
  { label: 'Configuración', icon: Settings, candidates: settingsCandidates }
];

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const can = useCan();
  const { url } = usePage<PageProps>();
  const resolved = nav.flatMap((item) => {
    const candidates = item.candidates ?? (item.route ? [{ perm: item.perm, route: item.route }] : []);
    const allowed = candidates.filter((candidate) => !candidate.perm || can(candidate.perm));

    if (allowed.length === 0) {
      return [];
    }

    return [
      {
        item,
        target: allowed[0].route,
        activeUrls: allowed.map((candidate) => candidate.route().url)
      }
    ];
  });
  const matches = (target: string) => url === target || url.startsWith(`${target}/`) || url.startsWith(`${target}?`);
  return (
    <nav aria-label="Navegación principal" className="p-4">
      <p className="font-display mb-4 text-lg font-extrabold tracking-wide uppercase">Ventas Almacén</p>
      <ul className="space-y-1">
        {resolved.map(({ item, target, activeUrls }) => {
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
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-[var(--primary)] text-[var(--primary-contrast)]' : 'hover:bg-[var(--hover)]'}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
