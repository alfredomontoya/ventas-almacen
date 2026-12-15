import { Package } from 'lucide-react';
import { money } from './format';
import type { PublicProduct } from './types';

function ProductCard({ product }: { product: PublicProduct }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] shadow-[var(--shadow-sm)] transition-shadow duration-150 hover:shadow-[var(--shadow)]">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-[var(--panel-alt)]">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            fetchPriority="low"
            className="h-full w-full object-cover"
            width={400}
            height={300}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 p-4 text-center text-[var(--muted)]">
            <Package className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide uppercase">{product.category}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-semibold tracking-wide text-[var(--muted)] uppercase">
          {[product.brand, product.category].filter(Boolean).join(' · ')}
        </p>
        <h3 className="text-base font-semibold leading-tight">{product.name}</h3>
        {product.measure ? <p className="text-sm text-[var(--muted)]">Medida {product.measure}</p> : null}
        <p className="font-display mt-auto pt-3 text-2xl font-bold text-[var(--primary)]">
          {money(product.sale_price)}
        </p>
      </div>
    </li>
  );
}

export function ProductShowcase({ products }: { products: PublicProduct[] }) {
  return (
    <section id="productos" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">Catálogo</p>
          <h2 className="display-title text-4xl sm:text-5xl">Productos destacados</h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          Precios en bolivianos. Consulta disponibilidad en tienda.
        </p>
      </div>
      {products.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
          Aún no hay productos publicados. Visítanos pronto.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  );
}
