export type CustomerRecord = {
  id: number;
  name: string;
  document_type: string;
  document_number: string | null;
  nit: string | null;
  business_name: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  photo_url: string | null;
  notes: string | null;
  active: boolean;
};

export type SupplierRecord = {
  id: number;
  name: string;
  nit: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  contact_person: string | null;
  notes: string | null;
  active: boolean;
};

export type WarehouseRecord = {
  id: number;
  code: string;
  name: string;
  address: string | null;
  is_default: boolean;
  active: boolean;
};

export type PurchaseDetailLine = {
  id: number;
  product_id: number;
  product_name: string;
  sku: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
};

export type PurchaseRecord = {
  id: number;
  number: string;
  supplier_id: number;
  supplier_name: string;
  warehouse_id: number;
  warehouse_name: string;
  purchase_date: string;
  invoice_number: string | null;
  subtotal: string;
  discount: string;
  total: string;
  notes: string | null;
  status: string;
  confirmed_at: string | null;
  details_count: number;
  details: PurchaseDetailLine[];
};

export type PurchaseDetailRecord = PurchaseRecord;

export type PurchaseEditRecord = PurchaseRecord;

export type ProductOption = {
  id: number;
  name: string;
  sku: string;
  purchase_price: string;
};

export type PurchaseFilters = {
  q: string;
  status: string | null;
  supplier_id: string | null;
};

export type InventoryRecord = {
  id: number;
  product_id: number;
  product_name: string;
  sku: string;
  warehouse_id: number;
  warehouse_name: string;
  quantity: number;
  minimum_stock: number;
};

export type InventoryFilters = {
  q: string;
  warehouse_id: string | null;
  low_stock: string | null;
};

export type MovementRecord = {
  id: number;
  product_name: string;
  sku: string;
  warehouse_name: string;
  destination_warehouse_name: string | null;
  type: string;
  quantity: number;
  balance_after: number;
  unit_cost: string | null;
  notes: string | null;
  happened_at: string;
  user_name: string | null;
};

export type KardexFilters = {
  product_id: string | null;
  warehouse_id: string | null;
  type: string | null;
  from: string | null;
  to: string | null;
};
