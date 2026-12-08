import { useState } from 'react';
import { cartTotal, itemStockLimit, stockShortage } from './posUtils';
import type { PosCombo, PosItem, PosItemType, PosProduct } from './types';

type CatalogItem = { id: number; name: string; price: string };

type Options = {
  products: PosProduct[];
  combos: PosCombo[];
  warehouseId: number;
  discount: string;
  onWarehouseChange: (value: string) => void;
};

export function usePosCart({ products, combos, warehouseId, discount, onWarehouseChange }: Options) {
  const [items, setItems] = useState<PosItem[]>([]);
  const [clientError, setClientError] = useState<string | null>(null);

  const limitFor = (type: PosItemType, id: number, warehouse = warehouseId): number =>
    itemStockLimit(type, id, products, combos, warehouse);

  const reportStock = (name: string): false => {
    setClientError(`No hay stock suficiente de "${name}" en el almacén seleccionado.`);

    return false;
  };

  const checkStock = (warehouse = warehouseId): boolean => {
    const shortage = stockShortage(items, (line) => limitFor(line.item_type, line.item_id, warehouse));

    return shortage === null ? true : reportStock(shortage.name);
  };

  const addItem = (type: PosItemType, item: CatalogItem): void => {
    const key = `${type}:${item.id}`;
    const current = items.find((line) => line.key === key)?.quantity ?? 0;
    if (current + 1 > limitFor(type, item.id)) {
      reportStock(item.name);

      return;
    }
    setClientError(null);
    setItems((previous) => {
      const existing = previous.find((line) => line.key === key);
      if (existing) {
        return previous.map((line) => (line.key === key ? { ...line, quantity: line.quantity + 1 } : line));
      }

      return [
        ...previous,
        {
          key,
          item_type: type,
          item_id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          discount: '0'
        }
      ];
    });
  };

  const updateQuantity = (key: string, quantity: number): void => {
    const line = items.find((candidate) => candidate.key === key);
    if (!line) return;
    const safeQuantity = Number.isFinite(quantity) ? Math.max(1, Math.trunc(quantity)) : 1;
    if (safeQuantity > limitFor(line.item_type, line.item_id)) {
      reportStock(line.name);

      return;
    }
    setClientError(null);
    setItems((previous) => previous.map((item) => (item.key === key ? { ...item, quantity: safeQuantity } : item)));
  };

  const updateDiscount = (key: string, discount: string): void => {
    setClientError(null);
    setItems((previous) => previous.map((item) => (item.key === key ? { ...item, discount } : item)));
  };

  const removeItem = (key: string): void => {
    setItems((previous) => previous.filter((line) => line.key !== key));
    setClientError(null);
  };

  const changeWarehouse = (value: string): void => {
    if (!checkStock(Number(value))) return;
    setClientError(null);
    onWarehouseChange(value);
  };

  return {
    items,
    total: cartTotal(items, discount),
    clientError,
    setClientError,
    addItem,
    updateQuantity,
    updateDiscount,
    removeItem,
    changeWarehouse,
    ensureStock: checkStock
  };
}
