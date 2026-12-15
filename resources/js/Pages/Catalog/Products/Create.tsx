import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import routes from '@/routes/products';
import { ProductForm } from './ProductForm';
import type { ProductOptions } from './types';

type Props = ProductOptions;

export default function CreateProduct(props: Props) {
  return (
    <AppLayout title="Nuevo producto">
      <Head title="Nuevo producto" />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link
          href={routes.index({ mergeQuery: {} }).url}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al listado
        </Link>
        <div>
          <p className="text-sm text-[var(--muted)]">Catálogo / Productos</p>
          <h1 className="text-xl font-semibold">Nuevo producto</h1>
        </div>
      </div>
      <Card>
        <ProductForm
          record={null}
          options={props}
          onCancel={() => router.visit(routes.index({ mergeQuery: {} }).url)}
        />
      </Card>
    </AppLayout>
  );
}
