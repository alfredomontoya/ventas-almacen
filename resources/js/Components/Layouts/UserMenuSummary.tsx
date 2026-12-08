import { ShieldCheck } from 'lucide-react';
import { initials } from '@/Lib/initials';

type Props = {
  name: string;
  email: string;
  role: string;
};

export function UserMenuSummary({ name, email, role }: Props) {
  return (
    <div role="presentation" className="flex items-start gap-3 rounded-lg bg-[var(--panel-alt)] p-3">
      <span
        aria-hidden="true"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--primary)] text-sm font-bold text-[var(--primary-contrast)]"
      >
        {initials(name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{name}</p>
        <p className="truncate text-xs text-[var(--muted)]">{email}</p>
        <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2 py-0.5 text-[0.7rem] font-medium text-[var(--muted)]">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          {role}
        </span>
      </div>
    </div>
  );
}
