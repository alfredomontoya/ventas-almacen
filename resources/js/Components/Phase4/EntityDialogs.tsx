import type { ReactNode } from 'react';
import { ConfirmDialog } from '@/Components/Common/ConfirmDialog';
import { Dialog } from '@/Components/Common/Dialog';
import type { Entity, EntityDialogState } from './useEntityDialogs';

type Props<T extends Entity> = {
  dialogs: EntityDialogState<T>;
  createTitle: string;
  editTitle: string;
  renderForm: (record: T | null, close: () => void) => ReactNode;
};

export function EntityDialogs<T extends Entity>({ dialogs, createTitle, editTitle, renderForm }: Props<T>) {
  return (
    <>
      <Dialog open={dialogs.open} onClose={dialogs.close} title={dialogs.editing ? editTitle : createTitle}>
        {dialogs.open && renderForm(dialogs.editing, dialogs.close)}
      </Dialog>
      <ConfirmDialog
        open={dialogs.toggleItem !== null}
        onClose={() => dialogs.setToggleItem(null)}
        onConfirm={dialogs.confirmToggle}
        title="Cambiar estado"
        message={`¿Cambiar el estado de "${dialogs.toggleItem?.name ?? ''}"?`}
      />
    </>
  );
}
