export type PurchaseItemForm = {
  product_id: string;
  quantity: string;
  unit_price: string;
};

export type PurchaseFormValues = {
  supplier_id: string;
  warehouse_id: string;
  purchase_date: string;
  invoice_number: string;
  notes: string;
  discount: string;
  items: PurchaseItemForm[];
};
