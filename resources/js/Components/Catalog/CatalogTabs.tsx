import { useCan } from '@/Lib/can';
import categories from '@/routes/categories';
import products from '@/routes/products';
import subcategories from '@/routes/subcategories';
import { ModuleTabs, type ModuleTab } from '@/Components/Common/ModuleTabs';

export function CatalogTabs() {
  const can = useCan();
  const tabs: ModuleTab[] = [];

  if (can('categories.view')) {
    tabs.push({ label: 'Categorías', href: categories.index() });
  }

  if (can('subcategories.view')) {
    tabs.push({ label: 'Subcategorías', href: subcategories.index() });
  }

  if (can('products.view')) {
    tabs.push({ label: 'Productos', href: products.index() });
  }

  return <ModuleTabs ariaLabel="Secciones del catálogo" tabs={tabs} />;
}
