import { useEffect, useRef } from 'react';
import { fieldId } from '@/Lib/fieldId';

type Props = {
  errors: Record<string, string>;
  resolveId?: (field: string) => string;
  focusOnErrors?: boolean;
};

export function FormErrorSummary({ errors, resolveId = fieldId, focusOnErrors = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const messages = Object.entries(errors);
  const hasErrors = messages.length > 0;

  useEffect(() => {
    if (focusOnErrors && hasErrors) {
      ref.current?.focus();
    }
  }, [errors, hasErrors, focusOnErrors]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="rounded-lg border border-[var(--danger)]/40 bg-[var(--danger)]/5 p-3 text-sm"
    >
      <p className="font-semibold">Revisa los campos marcados:</p>
      <ul className="mt-1 list-inside list-disc">
        {messages.map(([field, message]) => (
          <li key={field}>
            <a className="underline" href={`#${resolveId(field)}`}>
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
