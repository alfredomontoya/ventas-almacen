import { Head, useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import { FieldError } from '@/Components/Common/FieldError';
import { ThemeToggle } from '@/Components/Common/ThemeToggle';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';

type Props = {
  profile: {
    name: string;
    username: string;
    email: string;
    theme: string;
    roles: string[];
    employee: { code: string; area: string | null; position: string | null } | null;
  };
};

export default function ProfileShow({ profile }: Props) {
  const profileForm = useForm({ name: profile.name, username: profile.username, email: profile.email });
  const pwdForm = useForm({ current_password: '', password: '', password_confirmation: '' });

  useEffect(() => {
    if (window.location.hash !== '#password') return;
    document.getElementById('password')?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <AppLayout title="Mi perfil">
      <Head title="Mi perfil" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Información personal">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              profileForm.put('/profile');
            }}
            className="space-y-4"
            noValidate
          >
            <div>
              <Label htmlFor="p-name">Nombre</Label>
              <Input
                id="p-name"
                value={profileForm.data.name}
                onChange={(e) => profileForm.setData('name', e.target.value)}
                aria-invalid={!!profileForm.errors.name}
                aria-describedby={profileForm.errors.name ? 'p-name-err' : undefined}
                required
              />
              <FieldError id="p-name-err" message={profileForm.errors.name} />
            </div>
            <div>
              <Label htmlFor="p-user">Usuario</Label>
              <Input
                id="p-user"
                value={profileForm.data.username}
                onChange={(e) => profileForm.setData('username', e.target.value)}
                aria-invalid={!!profileForm.errors.username}
                aria-describedby={profileForm.errors.username ? 'p-user-err' : undefined}
                required
              />
              <FieldError id="p-user-err" message={profileForm.errors.username} />
            </div>
            <div>
              <Label htmlFor="p-email">Correo</Label>
              <Input
                id="p-email"
                type="email"
                value={profileForm.data.email}
                onChange={(e) => profileForm.setData('email', e.target.value)}
                aria-invalid={!!profileForm.errors.email}
                aria-describedby={profileForm.errors.email ? 'p-email-err' : undefined}
                required
              />
              <FieldError id="p-email-err" message={profileForm.errors.email} />
            </div>
            <Button type="submit" disabled={profileForm.processing}>
              Guardar perfil
            </Button>
          </form>
        </Card>
        <Card id="password" title="Seguridad y apariencia">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              pwdForm.put('/profile/password', { onSuccess: () => pwdForm.reset() });
            }}
            className="space-y-4"
            noValidate
          >
            <div>
              <Label htmlFor="p-cur">Contraseña actual</Label>
              <Input
                id="p-cur"
                type="password"
                autoComplete="current-password"
                value={pwdForm.data.current_password}
                onChange={(e) => pwdForm.setData('current_password', e.target.value)}
                aria-invalid={!!pwdForm.errors.current_password}
                aria-describedby={pwdForm.errors.current_password ? 'p-cur-err' : undefined}
                required
              />
              <FieldError id="p-cur-err" message={pwdForm.errors.current_password} />
            </div>
            <div>
              <Label htmlFor="p-new">Nueva contraseña</Label>
              <Input
                id="p-new"
                type="password"
                autoComplete="new-password"
                value={pwdForm.data.password}
                onChange={(e) => pwdForm.setData('password', e.target.value)}
                aria-invalid={!!pwdForm.errors.password}
                aria-describedby={pwdForm.errors.password ? 'p-new-err' : undefined}
                required
              />
              <FieldError id="p-new-err" message={pwdForm.errors.password} />
            </div>
            <div>
              <Label htmlFor="p-conf">Confirmar contraseña</Label>
              <Input
                id="p-conf"
                type="password"
                autoComplete="new-password"
                value={pwdForm.data.password_confirmation}
                onChange={(e) => pwdForm.setData('password_confirmation', e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={pwdForm.processing}>
              Cambiar contraseña
            </Button>
          </form>
          <div className="mt-6 border-t border-[var(--border)] pt-4">
            <p className="mb-2 text-sm font-medium">Tema</p>
            <ThemeToggle />
          </div>
          <div className="mt-4 space-y-1 text-sm text-[var(--muted)]">
            <p>Roles: {profile.roles.join(', ') || '-'}</p>
            {profile.employee && (
              <p>
                Empleado: {profile.employee.code}
                {profile.employee.area ? ` · ${profile.employee.area}` : ''}
                {profile.employee.position ? ` · ${profile.employee.position}` : ''}
              </p>
            )}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
