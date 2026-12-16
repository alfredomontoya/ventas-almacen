import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageProps } from '@/Types/app';

const usePageMock = vi.fn<() => { props: PageProps }>();

vi.mock('@inertiajs/react', () => ({ usePage: () => usePageMock() }));

const { useCan } = await import('./can');

function pageWith(user: PageProps['auth']['user']) {
  return { props: { appName: 'Tajibo', auth: { user }, flash: {}, errors: {} } satisfies PageProps };
}

const user = {
  id: 1,
  name: 'Admin',
  username: 'admin',
  email: 'admin@test.com',
  theme: 'system' as const,
  roles: [],
  permissions: ['users.view']
};

describe('useCan', () => {
  beforeEach(() => {
    usePageMock.mockReset();
  });

  it('otorga todos los permisos a Superadministrador', () => {
    usePageMock.mockReturnValue(pageWith({ ...user, roles: ['Superadministrador'], permissions: [] }));

    const { result } = renderHook(() => useCan());

    expect(result.current('users.create')).toBe(true);
  });

  it('respeta permisos explícitos para roles regulares', () => {
    usePageMock.mockReturnValue(pageWith(user));

    const { result } = renderHook(() => useCan());

    expect(result.current('users.view')).toBe(true);
    expect(result.current('users.create')).toBe(false);
  });

  it('niega permisos cuando no hay usuario autenticado', () => {
    usePageMock.mockReturnValue(pageWith(null));

    const { result } = renderHook(() => useCan());

    expect(result.current('users.view')).toBe(false);
  });
});
