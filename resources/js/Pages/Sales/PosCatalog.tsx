import { Search } from 'lucide-react';
import { formatMoney } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { comboStock, productStock } from './posUtils';
import type { PosCombo, PosItemType, PosProduct, PosService } from './types';

type Props = {
  products: PosProduct[];
  combos: PosCombo[];
  services: PosService[];
  warehouseId: number;
  search: string;
  onSearch: (value: string) => void;
  onAdd: (type: PosItemType, item: { id: number; name: string; price: string }) => void;
};

function matches(query: string, values: (string | null)[]): boolean {
  const needle = query.trim().toLowerCase();

  return needle === '' || values.some((value) => (value ?? '').toLowerCase().includes(needle));
}

function ProductRow({
  product,
  warehouseId,
  onAdd
}: {
  product: PosProduct;
  warehouseId: number;
  onAdd: Props['onAdd'];
}) {
  const stock = productStock(product, warehouseId);

  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-2">
      <div className="flex min-w-0 items-center gap-2">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            className="h-10 w-10 shrink-0 rounded object-cover"
          />
        ) : (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[var(--panel)] text-xs text-[var(--muted)]">
            N/A
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <p className="truncate text-xs text-[var(--muted)]">
            {product.code}
            {product.sku ? ` · ${product.sku}` : ''}
            {product.brand ? ` · ${product.brand}` : ''}
            {product.category ? ` · ${product.category}` : ''}
            {product.measure ? ` · ${product.measure}` : ''}
          </p>
          <p className="text-xs text-[var(--muted)]">Stock: {stock}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-sm font-medium">{formatMoney(product.price)}</span>
        <Button
          type="button"
          variant="ghost"
          disabled={stock <= 0}
          aria-label={`Agregar ${product.name}`}
          onClick={() => onAdd('product', product)}
        >
          Agregar
        </Button>
      </div>
    </div>
  );
}

export function PosCatalog({ products, combos, services, warehouseId, search, onSearch, onAdd }: Props) {
  const visibleProducts = products.filter((product) =>
    matches(search, [
      product.name,
      product.code,
      product.sku,
      product.barcode,
      product.brand,
      product.category,
      product.measure
    ])
  );
  const visibleCombos = combos.filter((combo) => matches(search, [combo.name]));
  const visibleServices = services.filter((service) => matches(search, [service.name]));

  return (
    <div className="space-y-3">
      <search aria-label="Buscar en el catálogo">
        <label htmlFor="pos-search" className="relative block">
          <span className="visually-hidden">Buscar productos, combos o servicios</span>
          <Search
            className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--muted)]"
            aria-hidden="true"
          />
          <Input
            id="pos-search"
            name="pos-search"
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.preventDefault();
            }}
            placeholder="Buscar por nombre, SKU o código de barras"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-controls="pos-catalog-results"
            className="pl-9"
          />
        </label>
      </search>
      <div
        id="pos-catalog-results"
        role="region"
        aria-label="Resultados del catálogo"
        tabIndex={0}
        className="max-h-[28rem] overflow-y-auto pr-1"
      >
        {visibleProducts.map((product) => (
          <ProductRow key={`product-${product.id}`} product={product} warehouseId={warehouseId} onAdd={onAdd} />
        ))}
        {visibleCombos.map((combo) => {
          const stock = comboStock(combo, products, warehouseId);

          return (
            <div
              key={`combo-${combo.id}`}
              className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{combo.name}</p>
                <p className="text-xs text-[var(--muted)]">
                  Combo · {combo.components.length} componentes · Stock: {stock}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-sm font-medium">{formatMoney(combo.price)}</span>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={stock <= 0}
                  aria-label={`Agregar ${combo.name}`}
                  onClick={() => onAdd('combo', combo)}
                >
                  Agregar
                </Button>
              </div>
            </div>
          );
        })}
        {visibleServices.map((service) => (
          <div
            key={`service-${service.id}`}
            className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{service.name}</p>
              <p className="text-xs text-[var(--muted)]">Servicio</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-sm font-medium">{formatMoney(service.price)}</span>
              <Button
                type="button"
                variant="ghost"
                aria-label={`Agregar ${service.name}`}
                onClick={() => onAdd('service', service)}
              >
                Agregar
              </Button>
            </div>
          </div>
        ))}
        {visibleProducts.length + visibleCombos.length + visibleServices.length === 0 ? (
          <p role="status" className="py-4 text-sm text-[var(--muted)]">
            No se encontraron ítems.
          </p>
        ) : null}
      </div>
    </div>
  );
}
