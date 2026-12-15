import { Trash2 } from 'lucide-react';
import { formatMoney, toNumber } from '@/Components/Phase4/format';
import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { cartSubtotal, cartTotal, lineSubtotal } from './posUtils';
import type { PosItem } from './types';

type Props = {
  items: PosItem[];
  discount: string;
  onDiscountChange: (value: string) => void;
  onLineDiscountChange: (key: string, value: string) => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
};

export function PosCart({
  items,
  discount,
  onDiscountChange,
  onLineDiscountChange,
  onQuantityChange,
  onRemove
}: Props) {
  const subtotal = cartSubtotal(items);
  const total = cartTotal(items, discount);
  const countLabel = items.length === 1 ? '1 artículo en el carrito' : `${items.length} artículos en el carrito`;

  return (
    <div className="space-y-3">
      <p className="visually-hidden" aria-live="polite">
        {countLabel}
      </p>
      <div
        role="region"
        aria-label="Productos en el carrito"
        tabIndex={0}
        className="max-h-[22rem] space-y-2 overflow-y-auto pr-1"
      >
        {items.map((item) => (
          <div key={item.key} className="rounded-lg border border-[var(--border)] p-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.name}</p>
                <p className="text-xs text-[var(--muted)]">
                  {formatMoney(item.price)} · {item.item_type}
                </p>
              </div>
              <Button
                type="button"
                variant="danger"
                onClick={() => onRemove(item.key)}
                aria-label={`Quitar ${item.name}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label className="flex items-center gap-2 text-sm" htmlFor={`cart-qty-${item.key}`}>
                <span className="text-[var(--muted)]">
                  Cantidad<span className="visually-hidden"> de {item.name}</span>
                </span>
                <Input
                  id={`cart-qty-${item.key}`}
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={item.quantity}
                  onChange={(event) => onQuantityChange(item.key, Number(event.target.value))}
                  className="w-20"
                />
              </label>
              <label className="flex items-center gap-2 text-sm" htmlFor={`cart-discount-${item.key}`}>
                <span className="text-[var(--muted)]">
                  Descuento<span className="visually-hidden"> de {item.name}</span>
                </span>
                <Input
                  id={`cart-discount-${item.key}`}
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={item.discount}
                  onChange={(event) => onLineDiscountChange(item.key, event.target.value)}
                  className="w-24"
                />
              </label>
            </div>
            <div className="mt-2 flex justify-between gap-2 text-sm">
              <span className="text-[var(--muted)]">Subtotal</span>
              <span className="font-medium">{formatMoney(lineSubtotal(item))}</span>
            </div>
          </div>
        ))}
        {items.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[var(--border)] p-4 text-sm text-[var(--muted)]">
            Agrega productos, combos o servicios para iniciar la venta.
          </p>
        ) : null}
      </div>
      <div className="space-y-2 border-t border-[var(--border)] pt-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--muted)]">Subtotal</span>
          <span className="font-medium">{formatMoney(subtotal)}</span>
        </div>
        <label className="flex items-center justify-between gap-2 text-sm" htmlFor="cart-discount">
          <span className="text-[var(--muted)]">Descuento (Bs)</span>
          <Input
            id="cart-discount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={discount}
            onChange={(event) => onDiscountChange(event.target.value)}
            className="w-28"
          />
        </label>
        <div className="flex items-center justify-between text-base">
          <span className="font-medium">Total</span>
          <span className="font-semibold">{formatMoney(Math.max(0, total))}</span>
        </div>
        {toNumber(discount) > subtotal ? (
          <p role="alert" className="text-sm text-[var(--danger)]">
            El descuento supera el subtotal.
          </p>
        ) : null}
      </div>
    </div>
  );
}
