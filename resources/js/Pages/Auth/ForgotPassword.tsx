import { Head, useForm } from '@inertiajs/react';
import { FieldError } from '@/Components/Common/FieldError';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';

export default function ForgotPassword({ status }: { status?: string }) {
  const form = useForm({ email: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post('/forgot-password');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-4">
      <Head title="Recuperar contraseña" />
      <main className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Acceso</p>
        <h1 className="font-display text-3xl font-bold tracking-tight uppercase">Recuperar contraseña</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Te enviaremos un enlace para restablecer tu acceso.</p>
        {status && (
          <p className="mt-4 rounded-lg border border-[var(--ok)]/30 bg-[var(--ok)]/10 p-3 text-sm text-[var(--ok)]">
            {status}
          </p>
        )}
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <Label htmlFor="email">Correo electrónico</Label>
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
          <Button type="submit" disabled={form.processing} className="w-full">
            Enviar enlace
          </Button>
        </form>
      </main>
    </div>
  );
}
