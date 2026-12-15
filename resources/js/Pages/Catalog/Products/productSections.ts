export type ProductSection = {
  id: string;
  number: string;
  title: string;
  description: string;
  fields: string;
  errorFields: readonly string[];
};

export const productSections: readonly ProductSection[] = [
  {
    id: 'identificacion',
    number: '01',
    title: 'Identificación',
    description: 'Datos que identifican al producto dentro del catálogo.',
    fields: '8 campos',
    errorFields: ['code', 'sku', 'barcode', 'name', 'category_id', 'subcategory_id', 'brand_id', 'model']
  },
  {
    id: 'presentacion',
    number: '02',
    title: 'Presentación',
    description: 'Unidad, descripción, imágenes y visibilidad del producto.',
    fields: '5 campos',
    errorFields: ['unit', 'description', 'images', 'primary_image_index', 'image_entries', 'active', 'featured']
  },
  {
    id: 'medidas',
    number: '03',
    title: 'Medidas y especificaciones',
    description: 'Atributos técnicos y medidas comerciales del producto.',
    fields: '10 campos',
    errorFields: [
      'measure',
      'type',
      'width',
      'profile',
      'rim_diameter',
      'load_index',
      'speed_index',
      'construction_type',
      'terrain_type',
      'dot_info'
    ]
  },
  {
    id: 'compatibilidad',
    number: '04',
    title: 'Compatibilidad',
    description: 'Tipos de vehículos compatibles con el producto.',
    fields: '1 grupo',
    errorFields: ['vehicle_types']
  },
  {
    id: 'precios',
    number: '05',
    title: 'Precios e inventario',
    description: 'Costos, margen estimado y control de stock.',
    fields: '3 campos + margen',
    errorFields: ['purchase_price', 'sale_price', 'minimum_stock']
  }
];

export function errorBelongsToSection(field: string, section: ProductSection): boolean {
  return section.errorFields.some(
    (prefix) => field === prefix || field.startsWith(`${prefix}.`) || field.startsWith(`${prefix}[`)
  );
}

export function countSectionErrors(section: ProductSection, errors: Record<string, string>): number {
  return Object.keys(errors).filter((field) => errorBelongsToSection(field, section)).length;
}

export function firstErrorSection(
  sections: readonly ProductSection[],
  errors: Record<string, string>
): { section: ProductSection; field: string } | null {
  const fields = Object.keys(errors);

  for (const section of sections) {
    const field = fields.find((candidate) => errorBelongsToSection(candidate, section));

    if (field) {
      return { section, field };
    }
  }

  return null;
}
