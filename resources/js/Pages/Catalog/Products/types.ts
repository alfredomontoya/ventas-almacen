import type { Option } from '@/Components/Catalog/types';

export type ProductImageRecord = {
  id: number;
  url: string | null;
  is_primary: boolean;
  sort_order: number;
};

export type ProductRecord = {
  id: number;
  code: string;
  sku: string;
  barcode: string | null;
  name: string;
  description: string | null;
  category_id: number;
  category_name: string;
  subcategory_id: number | null;
  subcategory_name?: string | null;
  brand_id: number | null;
  brand_name: string | null;
  model: string | null;
  measure: string | null;
  type: string | null;
  unit: string;
  purchase_price: string;
  sale_price: string;
  minimum_stock: number;
  width: string | null;
  profile: string | null;
  rim_diameter: string | null;
  load_index: string | null;
  speed_index: string | null;
  construction_type: string | null;
  terrain_type: string | null;
  dot_info: string | null;
  active: boolean;
  featured: boolean;
  primary_image_url: string | null;
  images_count: number;
  images: ProductImageRecord[];
  vehicle_type_ids: number[];
  vehicle_types: string[];
};

export type ProductOptions = {
  categories: Option[];
  subcategories: Array<Option & { category_id: number }>;
  brands: Option[];
  vehicleTypes: Option[];
};

export type ProductFormValues = {
  code: string;
  sku: string;
  barcode: string;
  name: string;
  description: string;
  category_id: string;
  subcategory_id: string;
  brand_id: string;
  model: string;
  measure: string;
  type: string;
  unit: string;
  purchase_price: string;
  sale_price: string;
  minimum_stock: string;
  width: string;
  profile: string;
  rim_diameter: string;
  load_index: string;
  speed_index: string;
  construction_type: string;
  terrain_type: string;
  dot_info: string;
  active: boolean;
  featured: boolean;
  vehicle_types: number[];
  images: File[];
  primary_image_index: number | null;
  image_entries: Array<{
    id: number;
    is_primary: boolean;
    sort_order: number;
    remove: boolean;
  }>;
};
