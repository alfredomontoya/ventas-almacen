import { usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import type { PageProps } from '@/Types/app';

type ToastType = 'success' | 'error' | 'warning' | 'info';
type Toast = { key: string; message: string; type: ToastType };

const iconForType: Record<ToastType, typeof CircleCheck> = {
  success: CircleCheck,
  error: CircleAlert,
  warning: TriangleAlert,
  info: Info
};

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
      {toasts.map((toast) => {
        const Icon = iconForType[toast.type];
        return (
          <div
            key={toast.key}
            className="toast"
            data-type={toast.type}
            role={toast.type === 'error' ? 'alert' : 'status'}
            aria-atomic="true"
          >
            <div className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text)]" aria-hidden="true" />
              <p className="min-w-0 flex-1 text-sm font-medium">{toast.message}</p>
              <button
                ref={(element) => {
                  closeRefs.current[toast.key] = element;
                }}
                type="button"
                aria-label="Cerrar notificación"
                onClick={() => dismiss(toast.key)}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
