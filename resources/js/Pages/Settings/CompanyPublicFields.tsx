import type { useForm } from '@inertiajs/react';
import { ImageField } from '@/Components/Catalog/ImageField';
import { TextareaField, TextField } from '@/Components/Phase4/FormFields';
import { Card } from '@/Components/ui/Card';
import type { SettingsFormValues } from './types';

type Form = ReturnType<typeof useForm<SettingsFormValues>>;

type Props = {
  form: Form;
  logoUrl: string | null;
  heroUrl: string | null;
};

export function CompanyPublicFields({ form, logoUrl, heroUrl }: Props) {
  const linkErrors = form.errors as Record<string, string | undefined>;

  return (
    <Card title="Sitio público">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          field="email"
          label="Correo de contacto"
          type="email"
          value={form.data.email}
          onChange={(value) => form.setData('email', value)}
          error={form.errors.email}
        />
        <TextField
          field="website"
          label="Sitio web"
          type="url"
          placeholder="https://..."
          value={form.data.website}
          onChange={(value) => form.setData('website', value)}
          error={form.errors.website}
        />
        <TextareaField
          field="mission"
          label="Misión"
          value={form.data.mission}
          onChange={(value) => form.setData('mission', value)}
          error={form.errors.mission}
        />
        <TextareaField
          field="vision"
          label="Visión"
          value={form.data.vision}
          onChange={(value) => form.setData('vision', value)}
          error={form.errors.vision}
        />
        <TextField
          field="social_facebook"
          label="Facebook"
          type="url"
          placeholder="https://facebook.com/..."
          value={form.data.social_facebook}
          onChange={(value) => form.setData('social_facebook', value)}
          error={linkErrors['social_links.facebook']}
        />
        <TextField
          field="social_instagram"
          label="Instagram"
          type="url"
          placeholder="https://instagram.com/..."
          value={form.data.social_instagram}
          onChange={(value) => form.setData('social_instagram', value)}
          error={linkErrors['social_links.instagram']}
        />
        <TextField
          field="social_whatsapp"
          label="WhatsApp"
          type="url"
          placeholder="https://wa.me/591..."
          value={form.data.social_whatsapp}
          onChange={(value) => form.setData('social_whatsapp', value)}
          error={linkErrors['social_links.whatsapp']}
        />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <ImageField
          id="field-logo_image"
          label="Logotipo"
          existingUrl={logoUrl}
          file={form.data.logo_image}
          error={form.errors.logo_image}
          onChange={(file) => form.setData('logo_image', file)}
        />
        <ImageField
          id="field-hero_image"
          label="Imagen de portada"
          existingUrl={heroUrl}
          file={form.data.hero_image}
          error={form.errors.hero_image}
          onChange={(file) => form.setData('hero_image', file)}
        />
      </div>
      <p className="mt-2 text-sm text-[var(--muted)]">
        El logotipo y la imagen de portada se muestran en la página de inicio pública.
      </p>
    </Card>
  );
}
