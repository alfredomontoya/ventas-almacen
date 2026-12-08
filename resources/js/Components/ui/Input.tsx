import type { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        'w-full rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-base sm:text-sm',
        className
      )}
      {...props}
    />
  );
}
