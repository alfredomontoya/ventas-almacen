import { usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import type { PageProps } from '@/Types/app';

type Toast = { key: string; message: string; type: 'success' | 'error' };

export function FlashToasts() {
  const { flash } = usePage<PageProps>().props;
  const [seenFlash, setSeenFlash] = useState(flash);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const closeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const regionRef = useRef<HTMLDivElement>(null);

  if (seenFlash !== flash) {
    setSeenFlash(flash);
    setDismissed([]);
  }

  const toasts: Toast[] = [
    flash.success ? { key: `success:${flash.success}`, message: flash.success, type: 'success' } : null,
    flash.error ? { key: `error:${flash.error}`, message: flash.error, type: 'error' } : null
  ]
    .filter((toast): toast is Toast => toast !== null)
    .filter((toast) => !dismissed.includes(toast.key))
    .slice(0, 3);

  const dismiss = (key: string) => {
    const index = toasts.findIndex((toast) => toast.key === key);
    const nextKey = toasts[index + 1]?.key ?? toasts[index - 1]?.key;

    setDismissed((previous) => [...previous, key]);
    requestAnimationFrame(() => {
      if (nextKey) {
        closeRefs.current[nextKey]?.focus();
        return;
      }

      regionRef.current?.focus();
    });
  };

  return (
    <div ref={regionRef} className="toast-region" role="region" aria-label="Notificaciones" tabIndex={-1}>
      {toasts.map((toast) => (
        <div
          key={toast.key}
          className="toast"
          data-type={toast.type}
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-atomic="true"
        >
          <div className="flex items-start justify-between gap-3">
            <p>{toast.message}</p>
            <button
              ref={(element) => {
                closeRefs.current[toast.key] = element;
              }}
              type="button"
              aria-label="Cerrar notificación"
              onClick={() => dismiss(toast.key)}
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
