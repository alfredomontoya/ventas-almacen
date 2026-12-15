import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Pencil, Power } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Button } from '@/Components/ui/Button';
import { useCan } from '@/Lib/can';
import routes from '@/routes/products';
import { ProductSectionCard } from './ProductSectionCard';
import { ProductSectionNav } from './ProductSectionNav';
import { productSections } from './productSections';
import type { ProductRecord } from './types';

function money(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') return '-';
  const n = Number(value);
  return Number.isFinite(n) ? `Bs ${n.toFixed(2)}` : String(value);
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  const empty = value === null || value === undefined || value === '' || value === '-';
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-3">
      <dt className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">{label}</dt>
      <dd className={`mt-1 text-sm ${empty ? 'text-[var(--muted)]' : 'text-[var(--text)]'}`}>{empty ? '-' : value}</dd>
    </div>
  );
}

export default function ShowProduct({ product }: { product: ProductRecord }) {
  const can = useCan();
  const [confirmToggle, setConfirmToggle] = useState(false);
  const [identification, presentation, measures, compatibility, pricing] = productSections;
  const margin = Number(product.sale_price) - Number(product.purchase_price);
  const marginPct = Number(product.purchase_price) > 0 ? (margin / Number(product.purchase_price)) * 100 : null;
  const suggestion =
    margin < 0 ? 'El precio de venta está por debajo del costo.' : 'Verifica que el margen cubra gastos y comisión.';

  return (
    <AppLayout title={product.name}>
      <Head title={product.name} />

      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={routes.index({ mergeQuery: {} }).url}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--hover)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver
          </Link>
          <div>
            <p className="text-sm text-[var(--muted)]">Catálogo / Productos / Detalle</p>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold">{product.name}</h1>
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${product.active ? 'bg-[var(--ok)]/15 text-[var(--ok)]' : 'bg-[var(--danger)]/15 text-[var(--danger)]'}`}
              >
                {product.active ? 'Activo' : 'Inactivo'}
              </span>
              {product.featured && (
                <span className="inline-flex rounded-full bg-[var(--primary)]/15 px-2.5 py-1 text-xs font-medium text-[var(--primary)]">
                  Destacado
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--muted)]">
              Código interno: {product.code} · SKU: {product.sku}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {can('products.toggle') && (
            <Button type="button" variant="ghost" onClick={() => setConfirmToggle(true)}>
              <Power className="h-4 w-4" aria-hidden="true" />
              {product.active ? 'Desactivar' : 'Activar'}
            </Button>
          )}
          {can('products.edit') && (
            <Link href={routes.edit(product.id, { mergeQuery: {} }).url}>
              <Button type="button">
                <Pencil className="h-4 w-4" aria-hidden="true" />
                Editar
              </Button>
            </Link>
          )}
        </div>
      </div>

      <ProductSectionNav sections={productSections} label="Secciones del producto" />

      <div className="space-y-6">
        <ProductSectionCard section={identification} next={presentation}>
          <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Field label="Nombre del producto" value={product.name} />
            <Field label="Modelo" value={product.model} />
            <Field label="Categoría" value={product.category_name} />
            <Field label="Subcategoría" value={product.subcategory_name ?? null} />
            <Field label="Marca" value={product.brand_name} />
            <Field label="Código de barras" value={product.barcode} />
            <Field label="Código interno" value={product.code} />
            <Field label="SKU" value={product.sku} />
          </dl>
        </ProductSectionCard>

        <ProductSectionCard section={presentation} next={measures}>
          <div className="space-y-4">
            <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Field label="Unidad de medida" value={product.unit} />
              <Field label="Activo" value={product.active ? 'Sí' : 'No'} />
              <Field label="Destacado en sitio público" value={product.featured ? 'Sí' : 'No'} />
            </dl>
            <dl>
              <Field label="Descripción" value={product.description} />
            </dl>
            <div>
              <h3 className="text-sm font-medium">Imágenes del producto</h3>
              {product.images.length === 0 ? (
                <p className="mt-2 text-sm text-[var(--muted)]">Este producto no tiene imágenes.</p>
              ) : (
                <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {product.images.map((image) => (
                    <figure
                      key={image.id}
                      className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--panel-alt)]"
                    >
                      {image.url ? (
                        <img
                          src={image.url}
                          alt={`Imagen de ${product.name}`}
                          className="aspect-square w-full bg-[var(--panel-alt)] object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-square items-center justify-center text-sm text-[var(--muted)]">
                          Sin imagen
                        </div>
                      )}
                      <figcaption className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-[var(--muted)]">
                        <span>Orden {image.sort_order}</span>
                        {image.is_primary && <span className="font-medium text-[var(--primary)]">Principal</span>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ProductSectionCard>

        <ProductSectionCard section={measures} next={compatibility}>
          <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Field label="Medida comercial" value={product.measure} />
            <Field label="Tipo / uso" value={product.type} />
            <Field label="Ancho" value={product.width} />
            <Field label="Perfil" value={product.profile} />
            <Field label="Diámetro de aro" value={product.rim_diameter} />
            <Field label="Índice de carga" value={product.load_index} />
            <Field label="Índice de velocidad" value={product.speed_index} />
            <Field label="Construcción" value={product.construction_type} />
            <Field label="Terreno" value={product.terrain_type} />
            <Field label="Información DOT" value={product.dot_info} />
          </dl>
        </ProductSectionCard>

        <ProductSectionCard section={compatibility} next={pricing}>
          <h3 className="text-sm font-medium">Compatibilidad por tipo de vehículo</h3>
          {product.vehicle_types.length === 0 ? (
            <p className="mt-2 text-sm text-[var(--muted)]">Sin compatibilidades registradas.</p>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-2">
              {product.vehicle_types.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1 text-sm"
                >
                  {name}
                </li>
              ))}
            </ul>
          )}
        </ProductSectionCard>

        <ProductSectionCard section={pricing}>
          <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Field label="Precio de compra (Bs)" value={money(product.purchase_price)} />
            <Field label="Precio de venta (Bs)" value={money(product.sale_price)} />
            <Field label="Stock mínimo" value={product.minimum_stock} />
            <Field label="Margen estimado" value={money(margin)} />
            <Field label="Margen %" value={marginPct === null ? '-' : `${marginPct.toFixed(2)}%`} />
            <Field label="Sugerencia" value={suggestion} />
          </dl>
        </ProductSectionCard>
      </div>

      <ConfirmDialog
        open={confirmToggle}
        onClose={() => setConfirmToggle(false)}
        onConfirm={() => {
          router.patch(routes.toggle(product.id), {}, { onFinish: () => setConfirmToggle(false) });
        }}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${product.name}"?`}
      />
    </AppLayout>
  );
}
