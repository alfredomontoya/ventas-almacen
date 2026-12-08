import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { formatMoney } from '@/Components/Phase4/format';
import type { PurchaseDetailLine } from '@/Components/Phase4/types';

const columns: CatalogColumn<PurchaseDetailLine>[] = [
  { key: 'sku', label: 'SKU', render: (line) => line.sku },
  { key: 'quantity', label: 'Cantidad', render: (line) => line.quantity },
  { key: 'unit_price', label: 'Precio', render: (line) => formatMoney(line.unit_price) },
  { key: 'subtotal', label: 'Subtotal', render: (line) => formatMoney(line.subtotal) }
];

export function PurchaseDetailTable({ details }: { details: PurchaseDetailLine[] }) {
  return (
    <CatalogTable
      caption="Productos de la compra"
      columns={columns}
      rows={details}
      rowKey={(line) => line.id}
      rowHeader={(line) => line.product_name}
    />
  );
}
