import { usePage } from '@inertiajs/react';
import type { PageProps } from '@/Types/app';

export function useCan() {
  const { auth } = usePage<PageProps>().props;
  const perms = auth.user?.permissions ?? [];
  const roles = auth.user?.roles ?? [];
  const isSuper = roles.includes('Superadministrador');

  return (permission: string): boolean => isSuper || perms.includes(permission);
}
