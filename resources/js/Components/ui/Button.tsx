import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' };

export function Button({ className, variant = 'primary', ...props }: Props) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-[background-color,border-color,color,opacity,transform] duration-150 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' &&
          'bg-[var(--primary)] text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)] active:translate-y-px',
        variant === 'ghost' &&
          'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--hover)]',
        variant === 'danger' && 'bg-[var(--danger)] text-[var(--danger-contrast)] hover:opacity-90',
        className
      )}
      {...props}
    />
  );
}
