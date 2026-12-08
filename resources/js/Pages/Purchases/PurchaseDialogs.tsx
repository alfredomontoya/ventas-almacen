import type { Option } from '@/Components/Catalog/types';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { Dialog } from '@/Components/Common/Dialog';
import type { ProductOption, PurchaseEditRecord, PurchaseRecord } from '@/Components/Phase4/types';
import { PurchaseForm } from './PurchaseForm';

type Props = {
  open: boolean;
  editing: PurchaseEditRecord | null;
  confirmItem: PurchaseRecord | null;
  suppliers: Option[];
  warehouses: Option[];
  products: ProductOption[];
  onClose: () => void;
  onConfirm: () => void;
  onCloseConfirm: () => void;
};

export function PurchaseDialogs(props: Props) {
  const { open, editing, confirmItem, suppliers, warehouses, products, onClose, onConfirm, onCloseConfirm } = props;

  return (
    <>
      <Dialog open={open} onClose={onClose} title={editing ? 'Editar compra' : 'Nueva compra'}>
        {open && (
          <PurchaseForm
            key={editing?.id ?? 'new'}
            record={editing}
            suppliers={suppliers}
            warehouses={warehouses}
            products={products}
            onSuccess={onClose}
            onCancel={onClose}
          />
        )}
      </Dialog>
      <ConfirmDialog
        open={confirmItem !== null}
        onClose={onCloseConfirm}
        onConfirm={onConfirm}
        title="Confirmar compra"
        message={`¿Confirmar la compra "${confirmItem?.number ?? ''}"? Esta acción ingresará el stock.`}
      />
    </>
  );
}
