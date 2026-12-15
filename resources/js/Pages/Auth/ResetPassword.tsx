import { Head, useForm } from '@inertiajs/react';
import { FieldError } from '@/Components/Common/FieldError';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';

type Props = { token: string; email: string };

export default function ResetPassword({ token, email }: Props) {
  const form = useForm({ token, email, password: '', password_confirmation: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post('/reset-password');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-4">
      <Head title="Restablecer contraseña" />
      <main className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Acceso</p>
        <h1 className="font-display text-3xl font-bold tracking-tight uppercase">Restablecer contraseña</h1>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <Label htmlFor="email">Correo</Label>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              value={form.data.email}
              onChange={(e) => form.setData('email', e.target.value)}
              aria-invalid={!!form.errors.email}
              aria-describedby={form.errors.email ? 'email-err' : undefined}
              required
            />
            <FieldError id="email-err" message={form.errors.email} />
          </div>
          <div>
            <Label htmlFor="password">Nueva contraseña</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              value={form.data.password}
              onChange={(e) => form.setData('password', e.target.value)}
              aria-invalid={!!form.errors.password}
              aria-describedby={form.errors.password ? 'password-err' : undefined}
              required
            />
            <FieldError id="password-err" message={form.errors.password} />
          </div>
          <div>
            <Label htmlFor="password_confirmation">Confirmar contraseña</Label>
            <Input
              id="password_confirmation"
              type="password"
              autoComplete="new-password"
              value={form.data.password_confirmation}
              onChange={(e) => form.setData('password_confirmation', e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={form.processing} className="w-full">
            Restablecer
          </Button>
        </form>
      </main>
    </div>
  );
}
