import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { FieldError } from '@/Components/Common/FieldError';

export default function ForgotPassword({ status }: { status?: string }) {
  const form = useForm({ email: '' });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post('/forgot-password');
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Head title="Recuperar contraseña" />
      <main className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-sm">
        <h1 className="mb-4 text-2xl font-semibold">Recuperar contraseña</h1>
        {status && <p className="mb-4 text-sm text-[var(--ok)]">{status}</p>}
        <form onSubmit={submit} className="space-y-4" noValidate>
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
