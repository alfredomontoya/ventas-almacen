import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' };

export function Button({ className, variant = 'primary', ...props }: Props) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium disabled:opacity-50',
        variant === 'primary' && 'bg-[var(--primary)] text-[var(--primary-contrast)]',
        variant === 'ghost' && 'border border-[var(--border)] bg-transparent text-[var(--text)]',
        variant === 'danger' && 'bg-[var(--danger)] text-[var(--danger-contrast)]',
        className
      )}
      {...props}
    />
  );
}
