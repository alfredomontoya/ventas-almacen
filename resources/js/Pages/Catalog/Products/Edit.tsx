import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import routes from '@/routes/products';
import { ProductForm } from './ProductForm';
import type { ProductOptions, ProductRecord } from './types';

type Props = ProductOptions & { product: ProductRecord };

export default function EditProduct({ product, ...options }: Props) {
  return (
    <AppLayout title={`Editar: ${product.name}`}>
      <Head title={`Editar ${product.name}`} />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link
          href={routes.show(product.id, { mergeQuery: {} }).url}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al detalle
        </Link>
        <div className="min-w-0">
          <p className="text-sm text-[var(--muted)]">Catálogo / Productos / Editar</p>
          <h1 className="truncate text-xl font-semibold">{product.name}</h1>
        </div>
      </div>
      <Card>
        <ProductForm
          record={product}
          options={options}
          onCancel={() => router.visit(routes.show(product.id, { mergeQuery: {} }).url)}
        />
      </Card>
    </AppLayout>
  );
}
