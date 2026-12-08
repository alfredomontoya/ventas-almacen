export type SaleFilters = {
  q: string;
  status: string | null;
  payment_type: string | null;
  from: string | null;
  to: string | null;
};

export type SaleRecord = {
  id: number;
  number: string;
  customer_name: string;
  warehouse_name: string;
  sale_date: string;
  total: string;
  status: string;
  payment_type: string;
  payment_status: string;
  details_count: number;
  user_name: string | null;
};

export type SaleDetailLine = {
  id: number;
  item_type: string;
  item_id: number;
  name: string;
  sku: string | null;
  quantity: number;
  unit_price: string;
  discount: string;
  subtotal: string;
};

export type SalePayment = {
  id: number;
  method: string;
  amount: string;
  reference: string | null;
  status: string;
  paid_at: string | null;
};

export type SaleCredit = {
  id: number;
  number: string;
  status: string;
  frequency: string;
  installments_count: number;
  installment_amount: string;
  first_due_date: string;
  down_payment: string;
  principal_amount: string;
  interest_rate: string;
  interest_total: string;
  total_amount: string;
  paid_amount: string;
  balance: string;
};

export type SaleDetailRecord = SaleRecord & {
  customer_id: number | null;
  warehouse_id: number;
  subtotal: string;
  discount: string;
  amount_tendered: string;
  change_due: string;
  notes: string | null;
  confirmed_at: string | null;
  cancelled_at: string | null;
  details: SaleDetailLine[];
  payments: SalePayment[];
  credit: SaleCredit | null;
};

export type SaleReceiptCompany = {
  name: string;
  nit: string | null;
  address: string | null;
  phone: string | null;
  footer: string | null;
};

export type PosStock = { warehouse_id: number; quantity: number };

export type PosProduct = {
  id: number;
  name: string;
  code: string;
  sku: string;
  barcode: string | null;
  brand: string | null;
  category: string | null;
  measure: string | null;
  price: string;
  image_url: string | null;
  stocks: PosStock[];
};

export type PosCombo = {
  id: number;
  name: string;
  price: string;
  components: { product_id: number; quantity: number }[];
};

export type PosService = { id: number; name: string; price: string };

export type PosWarehouse = { id: number; name: string; is_default: boolean };

export type PosCustomer = { id: number; name: string };

export type QrConfig = { image_url: string | null; reference: string | null };

export type PosItemType = 'product' | 'combo' | 'service';

export type PosItem = {
  key: string;
  item_type: PosItemType;
  item_id: number;
  name: string;
  price: string;
  quantity: number;
  discount: string;
};

export type PaymentMethod = 'cash' | 'qr' | 'mixed';

export type PosFormValues = {
  customer_id: string;
  warehouse_id: string;
  sale_date: string;
  discount: string;
  amount_tendered: string;
  notes: string;
};

export type SalePaymentPayload = {
  method: 'cash' | 'qr';
  amount: string;
  reference: string | null;
};

export type CreditFrequency = 'monthly' | 'biweekly';

export type CreditDefaults = {
  interest_rate: string;
  frequency: CreditFrequency;
};

export type CreditFormValues = {
  down_payment: string;
  installments_count: string;
  first_due_date: string;
  frequency: CreditFrequency;
  interest_rate: string;
  notes: string;
};

export type CompanySettingsRecord = {
  company_name: string;
  nit: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  mission: string | null;
  vision: string | null;
  social_links: Record<string, string | null> | null;
  qr_image_path: string | null;
  qr_reference: string | null;
  receipt_footer: string | null;
  qr_image_url: string | null;
  logo_url: string | null;
  hero_image_url: string | null;
  interest_rate: string;
  credit_frequency: CreditFrequency;
};
