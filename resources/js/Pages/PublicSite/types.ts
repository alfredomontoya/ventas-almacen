export type PublicCompany = {
  name: string;
  nit: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  mission: string | null;
  vision: string | null;
  social_links: Record<string, string | null> | null;
  logo_url: string | null;
  hero_image_url: string | null;
};

export type PublicProduct = {
  id: number;
  name: string;
  brand: string | null;
  category: string;
  measure: string | null;
  sale_price: string;
  image_url: string | null;
};

export type PublicService = {
  id: number;
  name: string;
  description: string | null;
  price: string;
  duration_minutes: number | null;
  featured: boolean;
};

export type PublicHomeProps = {
  company: PublicCompany;
  products: PublicProduct[];
  services: PublicService[];
};
