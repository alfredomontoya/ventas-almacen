import { Link, usePage } from '@inertiajs/react';
import type { RouteDefinition } from '@/wayfinder';

export type ModuleTab = {
  label: string;
  href: RouteDefinition<'get'>;
  activeWhen?: (path: string) => boolean;
};

export function ModuleTabs({ ariaLabel, tabs }: { ariaLabel: string; tabs: ModuleTab[] }) {
  const { url } = usePage();
  const path = url.split('?')[0];

  if (tabs.length === 0) {
    return null;
  }

  return (
    <nav aria-label={ariaLabel} className="mb-4 border-b border-[var(--border)]">
      <ul className="-mb-px flex flex-wrap gap-1">
        {tabs.map((tab) => {
          const active = tab.activeWhen
            ? tab.activeWhen(path)
            : path === tab.href.url || path.startsWith(`${tab.href.url}/`);

          return (
            <li key={tab.href.url}>
              <Link
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center border-b-2 px-3 text-sm font-medium ${
                  active
                    ? 'border-[var(--primary)] text-[var(--primary)]'
                    : 'border-transparent hover:border-[var(--border)] hover:text-[var(--primary)]'
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
