import { Dialog } from './Dialog';
import { Button } from '@/Components/ui/Button';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  processing?: boolean;
};

export function ConfirmDialog({ open, onClose, onConfirm, title, message, processing }: Props) {
  return (
    <Dialog open={open} onClose={onClose} title={title} dismissOnBackdropClick>
      <p className="mb-4 text-sm text-[var(--muted)]">{message}</p>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onClose} autoFocus>
          Cancelar
        </Button>
        <Button type="button" variant="danger" onClick={onConfirm} disabled={processing}>
          Confirmar
        </Button>
      </div>
    </Dialog>
  );
}
