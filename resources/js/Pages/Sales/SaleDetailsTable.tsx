import { CatalogTable, type CatalogColumn } from '@/Components/Catalog/CatalogTable';
import { formatMoney } from '@/Components/Phase4/format';
import type { SaleDetailLine } from './types';

const columns: CatalogColumn<SaleDetailLine>[] = [
  { key: 'quantity', label: 'Cantidad', render: (line) => line.quantity },
  { key: 'price', label: 'Precio', render: (line) => formatMoney(line.unit_price) },
  { key: 'discount', label: 'Descuento', render: (line) => formatMoney(line.discount) },
  { key: 'subtotal', label: 'Subtotal', render: (line) => formatMoney(line.subtotal) }
];

export function SaleDetailsTable({ details }: { details: SaleDetailLine[] }) {
  return (
    <CatalogTable
      caption="Detalle de la venta"
      columns={columns}
      rows={details}
      rowKey={(line) => line.id}
      rowHeader={(line) => (
        <span className="flex flex-col">
          <span className="font-medium">{line.name}</span>
          <span className="text-xs text-[var(--muted)]">
            {line.item_type}
            {line.sku ? ` · ${line.sku}` : ''}
          </span>
        </span>
      )}
    />
  );
}
