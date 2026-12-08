import { usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FlashToasts } from '@/Components/Common/FlashToasts';
import { ThemeToggle } from '@/Components/Common/ThemeToggle';
import { applyTheme } from '@/Lib/theme';
import { SidebarContent } from './Sidebar';
import { UserMenu } from './UserMenu';
import type { PageProps } from '@/Types/app';

export default function AppLayout({ title, children }: { title: string; children: ReactNode }) {
  const { auth, preferences } = usePage<PageProps>().props;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const savedTheme = auth.user?.theme;

  useEffect(() => {
    if (savedTheme) applyTheme(savedTheme);
  }, [savedTheme]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;
    const threshold = 1 / window.innerWidth;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (entry && entry.intersectionRatio < threshold) dialog.close();
      },
      { root: dialog, threshold: [threshold, 1] }
    );
    observer.observe(sheet);
    const onCancel = (e: Event) => {
      if ((e as Event).cancelable) {
        e.preventDefault();
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
      }
    };
    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    const updateBackdrop = () => {
      if (!supportsScrollTimeline && sheet.offsetWidth > 0) {
        const ratio = 1 - scroller.scrollLeft / sheet.offsetWidth;
        dialog.style.setProperty('--drawer-backdrop', String(Math.min(1, Math.max(0, ratio))));
      }
    };
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('click', onClick);
    dialog.addEventListener('close', onClose);
    scroller.addEventListener('scroll', updateBackdrop, { passive: true });
    updateBackdrop();
    return () => {
      observer.disconnect();
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('click', onClick);
      dialog.removeEventListener('close', onClose);
      scroller.removeEventListener('scroll', updateBackdrop);
    };
  }, []);

  const open = () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;

    if (!dialog || !scroller) {
      return;
    }

    dialog.showModal();
    setDrawerOpen(true);

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scroller.scrollTo({ left: 0, behavior: 'auto' }));
      });
      return;
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };
  const close = () => scrollerRef.current?.scrollTo({ left: scrollerRef.current.offsetWidth, behavior: 'auto' });

  return (
    <div
      className="app-shell min-h-screen lg:grid lg:grid-cols-[16rem_1fr]"
      data-density={preferences?.table_density ?? 'comfortable'}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[var(--primary)] focus:px-3 focus:py-2 focus:text-[var(--primary-contrast)]"
      >
        Saltar al contenido
      </a>
      <aside className="hidden border-r border-[var(--border)] bg-[var(--panel)] lg:block">
        <SidebarContent />
      </aside>
      <dialog ref={dialogRef} id="app-drawer" className="app-drawer lg:hidden" aria-label="Menú de navegación">
        <div ref={scrollerRef} className="drawer-scroller">
          <div ref={sheetRef} className="drawer-sheet">
            <div className="flex justify-end p-2">
              <button type="button" onClick={close} aria-label="Cerrar menú" autoFocus>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <SidebarContent onNavigate={close} />
          </div>
        </div>
      </dialog>
      <div>
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--panel)] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              className="lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={drawerOpen}
              aria-controls="app-drawer"
              onClick={open}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <h1 className="truncate text-lg font-semibold">{title}</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle variant="switch" />
            <UserMenu />
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="p-4">
          {children}
        </main>
      </div>
      <FlashToasts />
    </div>
  );
}
