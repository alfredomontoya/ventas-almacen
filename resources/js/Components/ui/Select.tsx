import type { SelectHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={clsx(
        'w-full rounded-lg border border-[var(--input-border)] bg-[var(--panel-alt)] px-3 py-2.5 text-base text-[var(--text)] transition-[border-color,box-shadow] duration-150 focus-visible:border-[var(--ring)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm',
        className
      )}
      {...props}
    />
  );
}
