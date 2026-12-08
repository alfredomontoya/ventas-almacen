import { FieldError } from '@/Components/Common/FieldError';
import { FieldGroup, SelectField, TextField } from '@/Components/Phase4/FormFields';
import { formatMoney, toNumber } from '@/Components/Phase4/format';
import type { ProductOption } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import type { PurchaseItemForm } from './types';

type RowProps = {
  item: PurchaseItemForm;
  index: number;
  products: ProductOption[];
  selectedIds: number[];
  errors: Record<string, string>;
  onChange: (index: number, patch: Partial<PurchaseItemForm>) => void;
  onRemove: (index: number) => void;
};

type Props = {
  items: PurchaseItemForm[];
  products: ProductOption[];
  discount: string;
  errors: Record<string, string>;
  onChange: (items: PurchaseItemForm[]) => void;
};

function itemsSubtotal(items: PurchaseItemForm[]): number {
  return items.reduce((total, item) => total + toNumber(item.quantity) * toNumber(item.unit_price), 0);
}

function productOptions(products: ProductOption[], item: PurchaseItemForm, selectedIds: number[]) {
  return products
    .filter((product) => product.id === Number(item.product_id) || !selectedIds.includes(product.id))
    .map((product) => ({ value: String(product.id), label: `${product.name} (${product.sku})` }));
}

function PurchaseItemRow({ item, index, products, selectedIds, errors, onChange, onRemove }: RowProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_7rem_8rem_auto]">
      <SelectField
        field={`items.${index}.product_id`}
        label="Producto"
        value={item.product_id}
        options={productOptions(products, item, selectedIds)}
        onChange={(value) => onChange(index, { product_id: value })}
        error={errors[`items.${index}.product_id`]}
        placeholder="Seleccione un producto"
      />
      <TextField
        field={`items.${index}.quantity`}
        label="Cantidad"
        type="number"
        min="1"
        value={item.quantity}
        onChange={(value) => onChange(index, { quantity: value })}
        error={errors[`items.${index}.quantity`]}
        required
      />
      <TextField
        field={`items.${index}.unit_price`}
        label="Precio (Bs)"
        type="number"
        min="0"
        step="0.01"
        value={item.unit_price}
        onChange={(value) => onChange(index, { unit_price: value })}
        error={errors[`items.${index}.unit_price`]}
        required
      />
      <div className="flex items-end">
        <Button type="button" variant="danger" onClick={() => onRemove(index)}>
          Quitar
        </Button>
      </div>
    </div>
  );
}

function createItem(product: ProductOption): PurchaseItemForm {
  return { product_id: String(product.id), quantity: '1', unit_price: product.purchase_price };
}

function patchItem(item: PurchaseItemForm, patch: Partial<PurchaseItemForm>, products: ProductOption[]) {
  if (patch.product_id === undefined) return { ...item, ...patch };
  const product = products.find((candidate) => candidate.id === Number(patch.product_id));
  return { ...item, ...patch, unit_price: product?.purchase_price ?? item.unit_price };
}

export function PurchaseItemEditor({ items, products, discount, errors, onChange }: Props) {
  const selectedIds = items.map((item) => Number(item.product_id)).filter((id) => id > 0);
  const available = products.find((product) => !selectedIds.includes(product.id));
  const subtotal = itemsSubtotal(items);
  const updateItem = (index: number, patch: Partial<PurchaseItemForm>) => {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? patchItem(item, patch, products) : item)));
  };
  const addItem = () => {
    if (!available) return;
    const blankIndex = items.findIndex((item) => item.product_id === '');
    if (blankIndex >= 0) {
      updateItem(blankIndex, { product_id: String(available.id) });
      return;
    }
    onChange([...items, createItem(available)]);
  };
  const removeItem = (index: number) => onChange(items.filter((_, itemIndex) => itemIndex !== index));

  return (
    <FieldGroup legend="Productos de la compra" id="field-items">
      <Button type="button" variant="ghost" onClick={addItem} disabled={!available}>
        Agregar producto
      </Button>
      <FieldError id="field-items-error" message={errors.items} />
      {items.map((item, index) => (
        <PurchaseItemRow
          key={index}
          item={item}
          index={index}
          products={products}
          selectedIds={selectedIds}
          errors={errors}
          onChange={updateItem}
          onRemove={removeItem}
        />
      ))}
      <p className="text-sm">Subtotal: {formatMoney(subtotal)}</p>
      <p className="text-sm font-medium">Total: {formatMoney(subtotal - toNumber(discount))}</p>
    </FieldGroup>
  );
}
