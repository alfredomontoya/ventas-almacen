import { useCan } from '@/Lib/can';
import companyRoutes from '@/routes/settings/company';
import preferencesRoutes from '@/routes/settings/preferences';
import { ModuleTabs, type ModuleTab } from '@/Components/Common/ModuleTabs';

export function SettingsTabs() {
  const can = useCan();
  const tabs: ModuleTab[] = [{ label: 'Preferencias', href: preferencesRoutes.edit() }];

  if (can('settings.view')) {
    tabs.push({ label: 'Empresa', href: companyRoutes.edit() });
  }

  return <ModuleTabs ariaLabel="Secciones de configuración" tabs={tabs} />;
}
