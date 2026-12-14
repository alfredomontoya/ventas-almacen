import { router } from '@inertiajs/react';
import { useState } from 'react';
import type { RouteDefinition } from '@/wayfinder';

export type Entity = { id: number; name: string };

export type EntityDialogState<T extends Entity> = {
  open: boolean;
  editing: T | null;
  viewing: T | null;
  toggleItem: T | null;
  openCreate: () => void;
  openEdit: (record: T) => void;
  openView: (record: T) => void;
  close: () => void;
  closeView: () => void;
  setToggleItem: (record: T | null) => void;
  confirmToggle: () => void;
};

export function useEntityDialogs<T extends Entity>(
  toggleRoute: (id: number) => RouteDefinition<'patch'>
): EntityDialogState<T> {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [viewing, setViewing] = useState<T | null>(null);
  const [toggleItem, setToggleItem] = useState<T | null>(null);

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (record: T) => {
    setEditing(record);
    setOpen(true);
  };
  const openView = (record: T) => setViewing(record);
  const close = () => setOpen(false);
  const closeView = () => setViewing(null);
  const confirmToggle = () => {
    if (toggleItem) {
      router.patch(toggleRoute(toggleItem.id), {}, { onFinish: () => setToggleItem(null) });
    }
  };

  return {
    open,
    editing,
    viewing,
    toggleItem,
    openCreate,
    openEdit,
    openView,
    close,
    closeView,
    setToggleItem,
    confirmToggle
  };
}
