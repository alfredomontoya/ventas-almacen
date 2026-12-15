import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import type { RouteDefinition } from '@/wayfinder';

type Props = {
  href: RouteDefinition<'get'>;
  children: ReactNode;
  data?: Record<string, string | number>;
};

export function ActionLink({ href, children, data }: Props) {
  return (
    <Link
      href={href}
      data={data}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
    >
      {children}
    </Link>
  );
}
