import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import type { Option } from '@/Components/Catalog/types';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { toSelectOptions } from '@/Components/Phase4/format';
import type { ProductOption, PurchaseEditRecord } from '@/Components/Phase4/types';
import { Button } from '@/Components/ui/Button';
import purchaseRoutes from '@/routes/purchases';
import type { PageProps } from '@/Types/app';
import { PurchaseItemEditor } from './PurchaseItemEditor';
import type { PurchaseFormValues, PurchaseItemForm } from './types';

type Props = {
  record: PurchaseEditRecord | null;
  suppliers: Option[];
  warehouses: Option[];
  products: ProductOption[];
  onSuccess: () => void;
  onCancel: () => void;
};

type Form = ReturnType<typeof useForm<PurchaseFormValues>>;

function today(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;

  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function initialItems(record: PurchaseEditRecord | null, products: ProductOption[]): PurchaseItemForm[] {
  const details = record?.details ?? [];

  if (details.length === 0) {
    return [{ product_id: '', quantity: '1', unit_price: '0' }];
  }

  return details.map((line) => ({
    product_id: String(line.product_id ?? products.find((product) => product.sku === line.sku)?.id ?? ''),
    quantity: String(line.quantity),
    unit_price: line.unit_price
  }));
}

function initialValues(
  record: PurchaseEditRecord | null,
  suppliers: Option[],
  warehouses: Option[],
  products: ProductOption[],
  preferredWarehouseId: number | null = null
): PurchaseFormValues {
  const preferredWarehouse =
    preferredWarehouseId === null ? undefined : warehouses.find((item) => item.id === preferredWarehouseId);

  return {
    supplier_id: String(record?.supplier_id ?? suppliers.find((item) => item.name === record?.supplier_name)?.id ?? ''),
    warehouse_id: String(
      record?.warehouse_id ??
        warehouses.find((item) => item.name === record?.warehouse_name)?.id ??
        preferredWarehouse?.id ??
        ''
    ),
    purchase_date: record?.purchase_date?.slice(0, 10) ?? today(),
    invoice_number: record?.invoice_number ?? '',
    notes: record?.notes ?? '',
    discount: record?.discount ?? '0',
    items: initialItems(record, products)
  };
}

function HeaderFields({ form, suppliers, warehouses }: { form: Form; suppliers: Option[]; warehouses: Option[] }) {
  return (
    <>
      <SelectField
        field="supplier_id"
        label="Proveedor"
        value={form.data.supplier_id}
        options={toSelectOptions(suppliers)}
        onChange={(value) => form.setData('supplier_id', value)}
        error={form.errors.supplier_id}
        placeholder="Seleccione un proveedor"
      />
      <SelectField
        field="warehouse_id"
        label="Almacén"
        value={form.data.warehouse_id}
        options={toSelectOptions(warehouses)}
        onChange={(value) => form.setData('warehouse_id', value)}
        error={form.errors.warehouse_id}
        placeholder="Seleccione un almacén"
      />
      <TextField
        field="purchase_date"
        label="Fecha de compra"
        type="date"
        value={form.data.purchase_date}
        onChange={(value) => form.setData('purchase_date', value)}
        error={form.errors.purchase_date}
        required
      />
      <TextField
        field="invoice_number"
        label="Número de factura"
        value={form.data.invoice_number}
        onChange={(value) => form.setData('invoice_number', value)}
        error={form.errors.invoice_number}
      />
    </>
  );
}

function ExtraFields({ form }: { form: Form }) {
  return (
    <>
      <TextField
        field="notes"
        label="Notas"
        value={form.data.notes}
        onChange={(value) => form.setData('notes', value)}
        error={form.errors.notes}
      />
      <TextField
        field="discount"
        label="Descuento (Bs)"
        type="number"
        min="0"
        step="0.01"
        value={form.data.discount}
        onChange={(value) => form.setData('discount', value)}
        error={form.errors.discount}
      />
    </>
  );
}

export function PurchaseForm({ record, suppliers, warehouses, products, onSuccess, onCancel }: Props) {
  const { preferences } = usePage<PageProps>().props;
  const form = useForm<PurchaseFormValues>(
    initialValues(record, suppliers, warehouses, products, preferences?.default_warehouse_id ?? null)
  );
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const route = record === null ? purchaseRoutes.store() : purchaseRoutes.update(record.id);
    form.submit(route, { onSuccess });
  };

  return (
    <form className="space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} />
      <div className="grid gap-4 sm:grid-cols-2">
        <HeaderFields form={form} suppliers={suppliers} warehouses={warehouses} />
        <ExtraFields form={form} />
      </div>
      <PurchaseItemEditor
        items={form.data.items}
        products={products}
        discount={form.data.discount}
        errors={form.errors}
        onChange={(items) => form.setData('items', items)}
      />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={form.processing}>
          Guardar
        </Button>
      </div>
    </form>
  );
}
