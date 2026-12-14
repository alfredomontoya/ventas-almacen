import { usePage } from '@inertiajs/react';
import { Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FlashToasts } from '@/Components/Common/FlashToasts';
import { ThemeToggle } from '@/Components/Common/ThemeToggle';
import { applyTheme } from '@/Lib/theme';
import { SidebarContent } from './Sidebar';
import { UserMenu } from './UserMenu';
import type { PageProps } from '@/Types/app';

const SIDEBAR_COLLAPSED_KEY = 'sidebar-collapsed';

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

export default function AppLayout({ title, children }: { title: string; children: ReactNode }) {
  const { auth, preferences } = usePage<PageProps>().props;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const savedTheme = auth.user?.theme;


  useEffect(() => {
    if (savedTheme) applyTheme(savedTheme);
  }, [savedTheme]);

  const toggleCollapsed = () => {
    setCollapsed((value) => {
      const next = !value;
      try {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0');
      } catch {
        // no-op
      }
      return next;
    });
  };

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
    if (!dialog || !scroller) return;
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
      className={[
        'app-shell min-h-screen bg-[var(--bg)] lg:grid',
        collapsed ? 'lg:grid-cols-[5rem_1fr]' : 'lg:grid-cols-[16rem_1fr]'
      ].join(' ')}
      data-density={preferences?.table_density ?? 'comfortable'}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--primary-contrast)]"
      >
        Saltar al contenido
      </a>

      <aside className="hidden border-r border-[var(--border)] bg-[var(--sidebar)] lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col">
        <SidebarContent collapsed={collapsed} onToggleCollapse={toggleCollapsed} showCollapse />
      </aside>

      <dialog ref={dialogRef} id="app-drawer" className="app-drawer lg:hidden" aria-label="Menú de navegación">
        <div ref={scrollerRef} className="drawer-scroller">
          <div ref={sheetRef} className="drawer-sheet">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <span className="text-sm font-semibold text-[var(--text)]">Menú</span>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar menú"
                autoFocus
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <SidebarContent onNavigate={close} />
          </div>
        </div>
      </dialog>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--panel)]/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)] lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={drawerOpen}
              aria-controls="app-drawer"
              onClick={open}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--text)] lg:inline-flex"
              aria-label={collapsed ? 'Expandir menú lateral' : 'Contraer menú lateral'}
              onClick={toggleCollapsed}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight text-[var(--text)]">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle compact />
            <UserMenu />
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="flex-1 p-4 sm:p-6">
          <div className="mx-auto w-full max-w-[1600px] space-y-6">{children}</div>
        </main>
      </div>
      <FlashToasts />
    </div>
  );
}

