import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, ShieldCheck, Warehouse } from 'lucide-react';
import { FieldError } from '@/Components/Common/FieldError';
import { ThemeToggle } from '@/Components/Common/ThemeToggle';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { home, login } from '@/routes';
import type { PageProps } from '@/Types/app';

const appSlogan = 'Raíces firmes para hacer crecer tu negocio.';

export default function Login() {
  const { appName } = usePage<PageProps>().props;
  const form = useForm({ username: '', password: '', remember: false });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    form.post(login().url);
  };

  return (
    <div className="grid min-h-screen bg-[var(--bg)] text-[var(--text)] lg:grid-cols-[1.1fr_1fr]">
      <Head title="Iniciar sesión" />
      <section className="public-hero hidden flex-col justify-between p-10 lg:flex">
        <Link href={home()} className="inline-flex items-center gap-3 font-display text-2xl font-bold tracking-tight uppercase">
          <img src="/favicon.svg?v=3" alt="" className="h-10 w-10 shrink-0 rounded-lg object-contain" width={40} height={40} decoding="async" />
          <span>{appName}</span>
        </Link>
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">{appSlogan}</p>
          <h1 className="display-title max-w-lg text-5xl text-white">Control total de tu operación.</h1>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Warehouse className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Ventas, inventario y compras en
              un solo lugar.
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" /> Acceso seguro por roles y
              permisos.
            </li>
          </ul>
        </div>
        <div aria-hidden="true" className="tread-band h-2 w-40" />
      </section>
      <section className="flex flex-col p-4 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link href={home()} className="inline-flex items-center gap-1 text-sm font-medium hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Inicio
          </Link>
          <ThemeToggle persist={false} compact />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <main className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
            <div className="mb-4 flex items-center gap-3">
              <img src="/favicon.svg?v=3" alt="" className="h-11 w-11 shrink-0 rounded-xl object-contain" width={44} height={44} decoding="async" />
              <div className="min-w-0">
                <p className="font-display truncate text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
                  {appName}
                </p>
                <p className="truncate text-sm font-medium text-[var(--muted)]">{appSlogan}</p>
              </div>
            </div>
            <h2 className="mb-1 text-3xl font-bold tracking-tight">Iniciar sesión</h2>
            <p className="mb-6 text-sm text-[var(--muted)]">Ingresa con tu usuario o correo corporativo.</p>
            <form onSubmit={submit} noValidate className="space-y-4">
              <div>
                <Label htmlFor="username">Usuario o correo</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={form.data.username}
                  onChange={(e) => form.setData('username', e.target.value)}
                  aria-invalid={!!form.errors.username}
                  aria-describedby={form.errors.username ? 'username-error' : undefined}
                  required
                />
                <FieldError id="username-error" message={form.errors.username} />
              </div>
              <div>
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={form.data.password}
                  onChange={(e) => form.setData('password', e.target.value)}
                  aria-invalid={!!form.errors.password}
                  aria-describedby={form.errors.password ? 'password-error' : undefined}
                  required
                />
                <FieldError id="password-error" message={form.errors.password} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.data.remember}
                  onChange={(e) => form.setData('remember', e.target.checked)}
                />{' '}
                Recordarme
              </label>
              <Button type="submit" disabled={form.processing} className="w-full">
                Ingresar
              </Button>
            </form>
          </main>
        </div>
      </section>
    </div>
  );
}
