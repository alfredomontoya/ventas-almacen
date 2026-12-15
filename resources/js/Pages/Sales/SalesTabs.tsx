import { ModuleTabs, type ModuleTab } from '@/Components/Common/ModuleTabs';
import { useCan } from '@/Lib/can';
import sales from '@/routes/sales';

const posUrl = sales.pos().url;
const indexUrl = sales.index().url;

function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

function isPosPath(path: string): boolean {
  return normalizePath(path) === posUrl;
}

function isHistoryPath(path: string): boolean {
  const current = normalizePath(path);

  return current === indexUrl || (current.startsWith(`${indexUrl}/`) && !isPosPath(current));
}

export function SalesTabs() {
  const can = useCan();
  const tabs: ModuleTab[] = [];

  if (can('sales.create')) {
    tabs.push({
      label: 'Nueva venta',
      href: sales.pos(),
      activeWhen: isPosPath
    });
  }

  if (can('sales.view')) {
    tabs.push({
      label: 'Historial',
      href: sales.index(),
      activeWhen: isHistoryPath
    });
  }

  return <ModuleTabs ariaLabel="Secciones de ventas" tabs={tabs} />;
}
