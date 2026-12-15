import { router, useForm } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { Button } from '@/Components/ui/Button';
import { fieldId } from '@/Lib/fieldId';
import routes from '@/routes/products';
import { queryParams } from '@/wayfinder';
import {
  ProductCompatibilityFields,
  ProductIdentificationFields,
  ProductMeasureFields,
  ProductPricingFields,
  ProductPresentationFields
} from './ProductIdentityFields';
import { ProductImageEditor, resolvePrimaryIndex } from './ProductImageEditor';
import { ProductSectionCard } from './ProductSectionCard';
import { ProductTabs } from './ProductTabs';
import { countSectionErrors, firstErrorSection, productSections } from './productSections';
import { buildProductCodes } from './productCode';
import type { ProductFormValues, ProductOptions, ProductRecord } from './types';

type Props = {
  record: ProductRecord | null;
  options: ProductOptions;
  onCancel: () => void;
};

function initialValues(record: ProductRecord | null): ProductFormValues {
  return {
    code: record?.code ?? '',
    sku: record?.sku ?? '',
    barcode: record?.barcode ?? '',
    name: record?.name ?? '',
    description: record?.description ?? '',
    category_id: String(record?.category_id ?? ''),
    subcategory_id: String(record?.subcategory_id ?? ''),
    brand_id: String(record?.brand_id ?? ''),
    model: record?.model ?? '',
    measure: record?.measure ?? '',
    type: record?.type ?? '',
    unit: record?.unit ?? 'unidad',
    purchase_price: record?.purchase_price ?? '0',
    sale_price: record?.sale_price ?? '0',
    minimum_stock: String(record?.minimum_stock ?? 0),
    width: record?.width ?? '',
    profile: record?.profile ?? '',
    rim_diameter: record?.rim_diameter ?? '',
    load_index: record?.load_index ?? '',
    speed_index: record?.speed_index ?? '',
    construction_type: record?.construction_type ?? '',
    terrain_type: record?.terrain_type ?? '',
    dot_info: record?.dot_info ?? '',
    active: record?.active ?? true,
    featured: record?.featured ?? false,
    vehicle_types: record?.vehicle_type_ids ?? [],
    images: [],
    primary_image_index: null,
    image_entries: (record?.images ?? []).map((image) => ({
      id: image.id,
      is_primary: image.is_primary,
      sort_order: image.sort_order,
      remove: false
    }))
  };
}

function initialTabId(): string {
  if (typeof window === 'undefined') {
    return productSections[0].id;
  }

  const tab = new URLSearchParams(window.location.search).get('tab');

  return productSections.some((section) => section.id === tab) ? (tab as string) : productSections[0].id;
}

function focusTargets(field: string): string[] {
  if (field.startsWith('images') || field.startsWith('image_entries') || field === 'primary_image_index') {
    return ['field-images'];
  }

  if (field.startsWith('vehicle_types')) {
    return ['field-vehicle_types'];
  }

  if (field === 'unit') {
    return ['field-unit', 'field-unit-choice'];
  }

  return [fieldId(field)];
}

export function ProductForm({ record, options, onCancel }: Props) {
  const form = useForm<ProductFormValues>(initialValues(record));
  const [manualCodes, setManualCodes] = useState(Boolean(record));
  const [activeTab, setActiveTab] = useState(initialTabId);
  const [focusRequest, setFocusRequest] = useState<{ field: string; token: number } | null>(null);
  const focusToken = useRef(0);

  const selectedCategory = options.categories.find((item) => String(item.id) === form.data.category_id);
  const selectedBrand = options.brands.find((item) => String(item.id) === form.data.brand_id);
  const preview = useMemo(
    () => buildProductCodes({ categoryName: selectedCategory?.name, brandName: selectedBrand?.name, sequence: 1 }),
    [selectedCategory?.name, selectedBrand?.name]
  );

  const errorCounts = useMemo(
    () =>
      Object.fromEntries(
        productSections.map((section) => [section.id, countSectionErrors(section, form.errors)])
      ) as Record<string, number>,
    [form.errors]
  );

  useEffect(() => {
    if (!focusRequest) {
      return;
    }

    const target = focusTargets(focusRequest.field)
      .map((id) => document.getElementById(id))
      .find((node): node is HTMLElement => node !== null);

    if (!target) {
      return;
    }

    target.focus();

    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'center', inline: 'nearest' });
    }
  }, [focusRequest, activeTab]);

  const visitTab = (tab: string) => {
    if (typeof window === 'undefined') {
      return;
    }

    router.visit(`${window.location.pathname}${queryParams({ mergeQuery: { tab } })}`, {
      preserveState: true,
      preserveScroll: true,
      replace: true
    });
  };

  const changeTab = (tab: string) => {
    if (tab === activeTab) {
      return;
    }

    setActiveTab(tab);
    visitTab(tab);
  };

  const applyGeneratedCodes = () => {
    if (!preview) return;
    form.setData((data) => ({ ...data, code: preview.code, sku: preview.sku }));
  };

  const changeImageEntry = (index: number, patch: Partial<ProductFormValues['image_entries'][number]>) => {
    const entries = [...form.data.image_entries];
    if (!entries[index]) return;
    const next = { ...entries[index], ...patch };
    // Keep one primary image selected.
    if (patch.is_primary === true) {
      for (let i = 0; i < entries.length; i += 1) {
        entries[i] = { ...entries[i], is_primary: i === index };
      }
    }
    entries[index] = next;

    form.setData((data) => ({
      ...data,
      image_entries: entries,
      // Selecting an existing image as principal overrides any new upload selection.
      primary_image_index: patch.is_primary === true ? null : data.primary_image_index
    }));
  };

  const selectNewPrimary = (index: number) => {
    const entries = form.data.image_entries.map((entry) => ({ ...entry, is_primary: false }));
    form.setData((data) => ({ ...data, image_entries: entries, primary_image_index: index }));
  };

  const changeFiles = (files: File[]) => {
    form.setData((data) => ({
      ...data,
      images: files,
      primary_image_index: resolvePrimaryIndex(files, data.image_entries, data.primary_image_index)
    }));
  };

  const handleValidationError = (errors: Record<string, string>) => {
    const first = firstErrorSection(productSections, errors);

    if (!first) {
      return;
    }

    focusToken.current += 1;
    setActiveTab(first.section.id);
    setFocusRequest({ field: first.field, token: focusToken.current });
    visitTab(first.section.id);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    form.transform((data) => {
      if (!manualCodes && !record) {
        return { ...data, code: '', sku: '' };
      }
      return data;
    });

    if (record === null) {
      form.post(routes.store({ mergeQuery: {} }).url, {
        forceFormData: true,
        onError: handleValidationError
      });
      return;
    }

    // Use POST with method spoofing so FormData/file uploads and booleans are reliable.
    form.post(routes.update(record.id, { mergeQuery: {} }).url, {
      forceFormData: true,
      headers: { 'X-HTTP-Method-Override': 'PUT' },
      onError: handleValidationError
    });
  };

  const panels: Record<string, ReactNode> = {
    [productSections[0].id]: (
      <ProductSectionCard section={productSections[0]}>
        <ProductIdentificationFields
          form={form}
          options={options}
          manualCodes={manualCodes}
          preview={preview}
          isEditing={Boolean(record)}
          onToggleManualCodes={() => setManualCodes((value) => !value)}
          onGenerateCodes={applyGeneratedCodes}
        />
      </ProductSectionCard>
    ),
    [productSections[1].id]: (
      <ProductSectionCard section={productSections[1]}>
        <div className="space-y-4">
          <ProductPresentationFields form={form} />
          <ProductImageEditor
            existing={record?.images ?? []}
            entries={form.data.image_entries}
            files={form.data.images}
            errors={form.errors}
            primaryIndex={form.data.primary_image_index}
            onEntryChange={changeImageEntry}
            onFilesChange={changeFiles}
            onPrimaryChange={selectNewPrimary}
          />
        </div>
      </ProductSectionCard>
    ),
    [productSections[2].id]: (
      <ProductSectionCard section={productSections[2]}>
        <ProductMeasureFields form={form} />
      </ProductSectionCard>
    ),
    [productSections[3].id]: (
      <ProductSectionCard section={productSections[3]}>
        <ProductCompatibilityFields form={form} options={options} />
      </ProductSectionCard>
    ),
    [productSections[4].id]: (
      <ProductSectionCard section={productSections[4]}>
        <ProductPricingFields form={form} />
      </ProductSectionCard>
    )
  };

  return (
    <form className="catalog-form space-y-4" onSubmit={submit} noValidate>
      <FormErrorSummary errors={form.errors} resolveId={(field) => focusTargets(field)[0]} focusOnErrors={false} />
      <ProductTabs
        sections={productSections}
        activeId={activeTab}
        errorCounts={errorCounts}
        panels={panels}
        label="Secciones del producto"
        onChange={changeTab}
      />

      <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[var(--muted)]">
          {!record && !manualCodes
            ? 'El código interno y SKU se generarán automáticamente al guardar.'
            : 'Revisa los datos antes de guardar.'}
        </p>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" disabled={form.processing}>
            {form.processing ? 'Guardando...' : 'Guardar producto'}
          </Button>
        </div>
      </div>
    </form>
  );
}
