import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import { ImageField } from '@/Components/Catalog/ImageField';
import AppLayout from '@/Components/Layouts/AppLayout';
import { SettingsTabs } from '@/Components/Layouts/SettingsTabs';
import { SelectField, TextField } from '@/Components/Phase4/FormFields';
import { Button } from '@/Components/ui/Button';
import { Card } from '@/Components/ui/Card';
import companyRoutes from '@/routes/settings/company';
import type { CompanySettingsRecord } from '@/Pages/Sales/types';
import { CompanyPublicFields } from './CompanyPublicFields';
import type { SettingsFormValues } from './types';

type Props = { settings: CompanySettingsRecord };

const frequencyOptions = [
  { value: 'monthly', label: 'Mensual' },
  { value: 'biweekly', label: 'Quincenal' }
];

export default function CompanySettings({ settings }: Props) {
  const form = useForm<SettingsFormValues>({
    company_name: settings.company_name,
    nit: settings.nit ?? '',
    address: settings.address ?? '',
    phone: settings.phone ?? '',
    email: settings.email ?? '',
    website: settings.website ?? '',
    mission: settings.mission ?? '',
    vision: settings.vision ?? '',
    social_facebook: settings.social_links?.facebook ?? '',
    social_instagram: settings.social_links?.instagram ?? '',
    social_whatsapp: settings.social_links?.whatsapp ?? '',
    qr_reference: settings.qr_reference ?? '',
    receipt_footer: settings.receipt_footer ?? '',
    interest_rate: settings.interest_rate,
    credit_frequency: settings.credit_frequency,
    qr_image: undefined,
    logo_image: undefined,
    hero_image: undefined
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    form.transform(({ social_facebook, social_instagram, social_whatsapp, ...data }) => ({
      ...data,
      social_links: {
        facebook: social_facebook || null,
        instagram: social_instagram || null,
        whatsapp: social_whatsapp || null
      },
      _method: 'put'
    }));
    form.post(companyRoutes.update().url, { forceFormData: true, preserveScroll: true });
  };

  return (
    <AppLayout title="Configuración de la empresa">
      <Head title="Configuración de la empresa" />
      <SettingsTabs />
      <form className="mx-auto max-w-3xl space-y-4" onSubmit={submit} noValidate>
        <FormErrorSummary errors={form.errors} />
        <Card title="Datos de la empresa">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              field="company_name"
              label="Nombre de la empresa"
              value={form.data.company_name}
              onChange={(value) => form.setData('company_name', value)}
              error={form.errors.company_name}
              required
            />
            <TextField
              field="nit"
              label="NIT"
              value={form.data.nit}
              onChange={(value) => form.setData('nit', value)}
              error={form.errors.nit}
            />
            <TextField
              field="address"
              label="Dirección"
              value={form.data.address}
              onChange={(value) => form.setData('address', value)}
              error={form.errors.address}
            />
            <TextField
              field="phone"
              label="Teléfono"
              value={form.data.phone}
              onChange={(value) => form.setData('phone', value)}
              error={form.errors.phone}
            />
            <TextField
              field="receipt_footer"
              label="Mensaje al pie del comprobante"
              value={form.data.receipt_footer}
              onChange={(value) => form.setData('receipt_footer', value)}
              error={form.errors.receipt_footer}
            />
            <TextField
              field="qr_reference"
              label="Referencia visible del QR"
              value={form.data.qr_reference}
              onChange={(value) => form.setData('qr_reference', value)}
              error={form.errors.qr_reference}
            />
          </div>
        </Card>
        <CompanyPublicFields form={form} logoUrl={settings.logo_url} heroUrl={settings.hero_image_url} />
        <Card title="Créditos">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              field="interest_rate"
              label="Tasa de interés mensual (%)"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={form.data.interest_rate}
              onChange={(value) => form.setData('interest_rate', value)}
              error={form.errors.interest_rate}
              required
            />
            <SelectField
              field="credit_frequency"
              label="Frecuencia por defecto"
              value={form.data.credit_frequency}
              options={frequencyOptions}
              onChange={(value) => form.setData('credit_frequency', value === 'biweekly' ? 'biweekly' : 'monthly')}
              error={form.errors.credit_frequency}
            />
          </div>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Estos valores se usan como predeterminados al financiar una venta en el POS.
          </p>
        </Card>
        <Card title="QR de pagos">
          <ImageField
            id="field-qr_image"
            label="Imagen del QR"
            existingUrl={settings.qr_image_url}
            file={form.data.qr_image}
            error={form.errors.qr_image}
            onChange={(file) => form.setData('qr_image', file)}
          />
          <p className="mt-2 text-sm text-[var(--muted)]">
            El QR se muestra en el POS. El pago queda pendiente hasta que un usuario autorizado lo confirme.
          </p>
        </Card>
        <div className="flex justify-end">
          <Button type="submit" disabled={form.processing}>
            Guardar configuración
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
