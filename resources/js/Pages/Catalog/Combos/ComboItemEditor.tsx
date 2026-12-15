import { Button } from '@/Components/ui/Button';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { FieldError } from '@/Components/Common/FieldError';
import type { ComboFormValues, ComboProductOption } from './types';

type Item = ComboFormValues['items'][number];

type Props = {
  items: Item[];
  products: ComboProductOption[];
  price: string;
  errors: Record<string, string>;
  onChange: (items: Item[]) => void;
};

function referenceTotal(items: Item[], products: ComboProductOption[]): number {
  return items.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === Number(item.product_id));

    return total + Number(product?.price ?? 0) * Number(item.quantity || 0);
  }, 0);
}

export function ComboItemEditor({ items, products, price, errors, onChange }: Props) {
  const selectedIds = items.map((item) => Number(item.product_id)).filter((id) => id > 0);
  const available = products.find((product) => !selectedIds.includes(product.id));
  const total = referenceTotal(items, products);
  const savings = Math.max(0, total - Number(price || 0));

  const addItem = () => {
    if (available) {
      onChange([...items, { product_id: String(available.id), quantity: '1' }]);
    }
  };

  return (
    <fieldset className="space-y-3 rounded-lg border border-[var(--border)] p-3">
      <legend className="px-1 text-sm font-medium">Productos del combo</legend>
      <Button type="button" variant="ghost" onClick={addItem} disabled={!available}>
        Agregar producto
      </Button>
      <FieldError id="field-items-error" message={errors.items} />
      {items.map((item, index) => (
        <div key={index} className="grid gap-2 sm:grid-cols-[1fr_8rem_auto]">
          <div>
            <Label htmlFor={`field-items-${index}-product_id`}>Producto</Label>
            <Select
              id={`field-items-${index}-product_id`}
              value={item.product_id}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, product_id: event.target.value };
                onChange(next);
              }}
            >
              {products
                .filter((product) => product.id === Number(item.product_id) || !selectedIds.includes(product.id))
                .map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
            </Select>
          </div>
          <div>
            <Label htmlFor={`field-items-${index}-quantity`}>Cantidad</Label>
            <Input
              id={`field-items-${index}-quantity`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={(event) => {
                const next = [...items];
                next[index] = { ...item, quantity: event.target.value };
                onChange(next);
              }}
            />
          </div>
          <div className="flex items-end">
            <Button
              type="button"
              variant="danger"
              onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
            >
              Quitar
            </Button>
          </div>
        </div>
      ))}
      <p className="text-sm">Precio de referencia: Bs {total.toFixed(2)}</p>
      <p className="text-sm">Ahorro: Bs {savings.toFixed(2)}</p>
    </fieldset>
  );
}
