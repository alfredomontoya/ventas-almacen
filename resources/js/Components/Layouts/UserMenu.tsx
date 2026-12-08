import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, KeyRound, LogOut, UserRound } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { logout } from '@/routes';
import profile from '@/routes/profile';
import { initials } from '@/Lib/initials';
import type { PageProps } from '@/Types/app';
import { UserMenuSummary } from './UserMenuSummary';

const itemClass =
  'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--hover)]';

export function UserMenu() {
  const { auth } = usePage<PageProps>().props;
  const user = auth.user;
  const menuId = useId();
  const triggerId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const enterOnOpen = useRef(false);
  const [open, setOpen] = useState(false);

  const place = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu) return;

    const rect = trigger.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 8}px`;
    menu.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
    menu.style.left = 'auto';

    const overflow = rect.bottom + 8 + menu.offsetHeight - window.innerHeight;
    if (overflow > 0) {
      menu.style.top = `${Math.max(8, rect.top - menu.offsetHeight - 8)}px`;
    }
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const onToggle = (event: Event) => {
      const isOpen = (event as ToggleEvent).newState === 'open';
      setOpen(isOpen);

      if (!isOpen) return;

      place();
      if (enterOnOpen.current) {
        menu.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
      }
      enterOnOpen.current = false;
    };
    const onResize = () => {
      if (menu.matches(':popover-open')) place();
    };
    const onScroll = (event: Event) => {
      if (!menu.matches(':popover-open')) return;
      if (event.target instanceof Node && menu.contains(event.target)) return;

      menu.hidePopover();
    };

    menu.addEventListener('toggle', onToggle);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);

    return () => {
      menu.removeEventListener('toggle', onToggle);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [place]);

  useEffect(() => {
    const onFocusIn = (event: FocusEvent) => {
      const menu = menuRef.current;
      if (!menu?.matches(':popover-open')) return;

      const target = event.target as Node | null;
      if (target && (menu.contains(target) || triggerRef.current?.contains(target))) return;

      menu.hidePopover();
    };

    document.addEventListener('focusin', onFocusIn);
    return () => document.removeEventListener('focusin', onFocusIn);
  }, []);

  if (!user) return null;

  const close = () => menuRef.current?.hidePopover();
  const role = user.roles.join(' · ') || 'Sin rol';

  const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown') return;

    event.preventDefault();
    enterOnOpen.current = true;
    if (open) {
      menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
      return;
    }
    triggerRef.current?.click();
  };

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const menu = menuRef.current;
    if (!menu) return;

    const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const index = items.indexOf(document.activeElement as HTMLElement);
    const focusAt = (next: number) => {
      event.preventDefault();
      items[(next + items.length) % items.length]?.focus();
    };

    if (event.key === 'ArrowDown') focusAt(index + 1);
    else if (event.key === 'ArrowUp') focusAt(index - 1);
    else if (event.key === 'Home') focusAt(0);
    else if (event.key === 'End') focusAt(items.length - 1);
    else if (event.key === 'Tab') close();
    else if (event.key === 'Escape') {
      event.preventDefault();
      close();
      triggerRef.current?.focus();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        popoverTarget={menuId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Menú de ${user.name}`}
        onClick={(event) => {
          if (event.detail === 0) enterOnOpen.current = true;
        }}
        onKeyDown={onTriggerKeyDown}
        className={`flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] py-1 pr-3 pl-1 text-sm hover:bg-[var(--hover)] ${
          open ? 'bg-[var(--hover)]' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="grid h-8 w-8 place-items-center rounded-full bg-[var(--primary)] text-xs font-bold text-[var(--primary-contrast)]"
        >
          {initials(user.name)}
        </span>
        <span className="hidden max-w-40 truncate sm:inline">{user.name}</span>
        <ChevronDown
          className={`h-4 w-4 text-[var(--muted)] transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        role="menu"
        aria-labelledby={triggerId}
        onKeyDown={onMenuKeyDown}
        className="app-menu"
      >
        <UserMenuSummary name={user.name} email={user.email} role={role} />
        <hr aria-hidden="true" className="my-1 border-[var(--border)]" />
        <Link href={profile.show()} role="menuitem" onClick={close} className={itemClass}>
          <UserRound className="h-4 w-4" aria-hidden="true" /> Mi perfil
        </Link>
        <Link href={`${profile.show.url()}#password`} role="menuitem" onClick={close} className={itemClass}>
          <KeyRound className="h-4 w-4" aria-hidden="true" /> Actualizar contraseña
        </Link>
        <hr aria-hidden="true" className="my-1 border-[var(--border)]" />
        <Link
          href={logout()}
          method="post"
          as="button"
          role="menuitem"
          onClick={close}
          className={`${itemClass} text-[var(--danger)]`}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Cerrar sesión
        </Link>
      </div>
    </>
  );
}
