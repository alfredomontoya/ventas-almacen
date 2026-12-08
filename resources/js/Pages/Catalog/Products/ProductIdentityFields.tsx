import { SelectField, TextField, type ProductForm } from './ProductFields';
import type { ProductOptions } from './types';

export function IdentityFields({ form, options }: { form: ProductForm; options: ProductOptions }) {
  const subcategories = form.data.category_id
    ? options.subcategories.filter((option) => String(option.category_id) === form.data.category_id)
    : options.subcategories;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <TextField
        id="field-code"
        label="Código interno"
        value={form.data.code}
        error={form.errors.code}
        required
        onChange={(value) => form.setData('code', value)}
      />
      <TextField
        id="field-sku"
        label="SKU"
        value={form.data.sku}
        error={form.errors.sku}
        required
        onChange={(value) => form.setData('sku', value)}
      />
      <TextField
        id="field-name"
        label="Nombre"
        value={form.data.name}
        error={form.errors.name}
        required
        onChange={(value) => form.setData('name', value)}
      />
      <TextField
        id="field-barcode"
        label="Código de barras"
        value={form.data.barcode}
        error={form.errors.barcode}
        onChange={(value) => form.setData('barcode', value)}
      />
      <SelectField
        id="field-category_id"
        label="Categoría"
        value={form.data.category_id}
        options={options.categories}
        error={form.errors.category_id}
        onChange={(value) => {
          form.setData('category_id', value);
          form.setData('subcategory_id', '');
        }}
      />
      <SelectField
        id="field-subcategory_id"
        label="Subcategoría"
        value={form.data.subcategory_id}
        options={subcategories}
        error={form.errors.subcategory_id}
        onChange={(value) => form.setData('subcategory_id', value)}
      />
      <SelectField
        id="field-brand_id"
        label="Marca"
        value={form.data.brand_id}
        options={options.brands}
        error={form.errors.brand_id}
        onChange={(value) => form.setData('brand_id', value)}
      />
      <TextField
        id="field-model"
        label="Modelo"
        value={form.data.model}
        onChange={(value) => form.setData('model', value)}
      />
      <TextField
        id="field-measure"
        label="Medida"
        value={form.data.measure}
        onChange={(value) => form.setData('measure', value)}
      />
      <TextField
        id="field-unit"
        label="Unidad"
        value={form.data.unit}
        error={form.errors.unit}
        required
        onChange={(value) => form.setData('unit', value)}
      />
    </div>
  );
}

export function PriceFields({ form }: { form: ProductForm }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <TextField
        id="field-purchase_price"
        label="Precio de compra"
        type="number"
        step="0.01"
        min="0"
        value={form.data.purchase_price}
        error={form.errors.purchase_price}
        required
        onChange={(value) => form.setData('purchase_price', value)}
      />
      <TextField
        id="field-sale_price"
        label="Precio de venta"
        type="number"
        step="0.01"
        min="0"
        value={form.data.sale_price}
        error={form.errors.sale_price}
        required
        onChange={(value) => form.setData('sale_price', value)}
      />
      <TextField
        id="field-minimum_stock"
        label="Stock mínimo"
        type="number"
        min="0"
        value={form.data.minimum_stock}
        error={form.errors.minimum_stock}
        required
        onChange={(value) => form.setData('minimum_stock', value)}
      />
    </div>
  );
}
