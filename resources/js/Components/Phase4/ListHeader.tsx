import type { ReactNode } from 'react';

type Props = {
  description: string;
  action?: ReactNode;
};

export function ListHeader({ description, action }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm text-[var(--muted)]">{description}</p>
      {action}
    </div>
  );
}
