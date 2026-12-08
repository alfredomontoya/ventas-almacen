export type ComboProductOption = {
  id: number;
  name: string;
  price: string;
};

export type ComboItemRecord = {
  id: number;
  product_id: number;
  name: string;
  quantity: number;
  unit_price: string;
  subtotal: string;
};

export type ComboRecord = {
  id: number;
  name: string;
  description: string | null;
  image_url: string | null;
  price: string;
  active: boolean;
  items: ComboItemRecord[];
  reference_total: string;
  discount: string;
};

export type ComboFormValues = {
  name: string;
  description: string;
  price: string;
  active: boolean;
  image?: File;
  items: Array<{ product_id: string; quantity: string }>;
};
