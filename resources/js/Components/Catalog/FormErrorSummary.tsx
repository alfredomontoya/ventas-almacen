import { useEffect, useRef } from 'react';
import { fieldId } from '@/Lib/fieldId';

type Props = { errors: Record<string, string> };

export function FormErrorSummary({ errors }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const messages = Object.entries(errors);
  const hasErrors = messages.length > 0;

  useEffect(() => {
    if (hasErrors) {
      ref.current?.focus();
    }
  }, [errors, hasErrors]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div ref={ref} role="alert" tabIndex={-1} className="rounded-md border border-[var(--danger)] p-3 text-sm">
      <p className="font-semibold">Revisa los campos marcados:</p>
      <ul className="mt-1 list-inside list-disc">
        {messages.map(([field, message]) => (
          <li key={field}>
            <a className="underline" href={`#${fieldId(field)}`}>
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
