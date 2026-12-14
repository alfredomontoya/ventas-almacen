import type { ReactNode } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { DetailDialog, type DetailField } from '@/Components/Common/DetailDialog';
import { Dialog } from '@/Components/Common/Dialog';
import type { Entity, EntityDialogState } from './useEntityDialogs';

type Props<T extends Entity> = {
  dialogs: EntityDialogState<T>;
  createTitle: string;
  editTitle: string;
  detailTitle: (record: T) => string;
  detailFields: (record: T) => DetailField[];
  renderForm: (record: T | null, close: () => void) => ReactNode;
  renderDetailExtra?: (record: T) => ReactNode;
};

export function EntityDialogs<T extends Entity>({
  dialogs,
  createTitle,
  editTitle,
  detailTitle,
  detailFields,
  renderForm,
  renderDetailExtra
}: Props<T>) {
  return (
    <>
      <DetailDialog
        open={dialogs.viewing !== null}
        onClose={dialogs.closeView}
        title={dialogs.viewing ? detailTitle(dialogs.viewing) : 'Detalle'}
        fields={dialogs.viewing ? detailFields(dialogs.viewing) : []}
      >
        {dialogs.viewing && renderDetailExtra?.(dialogs.viewing)}
      </DetailDialog>
      <Dialog open={dialogs.open} onClose={dialogs.close} title={dialogs.editing ? editTitle : createTitle}>
        {dialogs.open && renderForm(dialogs.editing, dialogs.close)}
      </Dialog>
      <ConfirmDialog
        open={dialogs.toggleItem !== null}
        onClose={() => dialogs.setToggleItem(null)}
        onConfirm={dialogs.confirmToggle}
        title="Cambiar estado"
        message={`Â¿Cambiar el estado de "${dialogs.toggleItem?.name ?? ''}"?`}
      />
    </>
  );
}

