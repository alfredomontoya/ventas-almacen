import type { SelectHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={clsx(
        'w-full rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-base sm:text-sm',
        className
      )}
      {...props}
    />
  );
}
