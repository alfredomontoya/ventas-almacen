import { FieldError } from '@/Components/Common/FieldError';
import { FilePreview } from '@/Components/Catalog/FilePreview';
import { Button } from '@/Components/ui/Button';
import { Label } from '@/Components/ui/Label';
import type { ProductFormValues, ProductImageRecord } from './types';

type Entry = ProductFormValues['image_entries'][number];

type Props = {
  existing: ProductImageRecord[];
  entries: Entry[];
  files: File[];
  primaryIndex: number | null;
  errors: Record<string, string>;
  onEntryChange: (index: number, patch: Partial<Entry>) => void;
  onFilesChange: (files: File[]) => void;
  onPrimaryChange: (index: number) => void;
};

export function resolvePrimaryIndex(
  files: File[],
  entries: readonly Entry[],
  currentIndex: number | null
): number | null {
  const hasExistingPrimary = entries.some((entry) => !entry.remove && entry.is_primary);

  if (!hasExistingPrimary && files.length > 0) {
    return 0;
  }

  return currentIndex !== null && currentIndex < files.length ? currentIndex : null;
}

export function ProductImageEditor({
  existing,
  entries,
  files,
  primaryIndex,
  errors,
  onEntryChange,
  onFilesChange,
  onPrimaryChange
}: Props) {
  const visibleEntries = entries
    .map((entry, index) => ({ ...entry, image: existing[index], index }))
    .filter((entry) => !entry.remove);

  return (
    <fieldset className="space-y-3 rounded-lg border border-[var(--border)] p-3">
      <legend className="px-1 text-sm font-medium">Imágenes del producto</legend>
      <div>
        <Label htmlFor="field-images">Cargar imágenes</Label>
        <input
          id="field-images"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="block w-full text-sm"
          aria-invalid={!!errors.images}
          aria-describedby={errors.images ? 'field-images-error' : undefined}
          onChange={(event) => onFilesChange(Array.from(event.target.files ?? []))}
        />
        <FieldError id="field-images-error" message={errors.images} />
        <p className="mt-1 text-xs text-[var(--muted)]">
          Formatos: JPG, PNG o WebP. La primera imagen será la principal; puedes cambiarla con “Hacer principal”.
        </p>
      </div>
      {files.length > 0 && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {files.map((file, index) => {
            const isPrimary = primaryIndex === index;

            return (
              <li
                key={`${file.name}-${index}`}
                className={`flex flex-wrap items-center gap-2 rounded-lg border p-2 text-sm ${
                  isPrimary ? 'border-[var(--primary)] bg-[var(--hover)]' : 'border-[var(--border)]'
                }`}
              >
                <FilePreview file={file} alt="Vista previa" className="h-12 w-12 rounded object-cover" />
                <span className="min-w-24 flex-1 truncate">{file.name}</span>
                <Button
                  type="button"
                  variant="ghost"
                  aria-pressed={isPrimary}
                  aria-label={`${isPrimary ? 'Imagen principal' : 'Hacer principal'}: ${file.name}`}
                  onClick={() => onPrimaryChange(index)}
                >
                  {isPrimary ? 'Principal' : 'Hacer principal'}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
      {visibleEntries.length > 0 && (
        <ul className="space-y-2">
          {visibleEntries.map((entry) => (
            <li
              key={entry.id}
              className={`flex flex-wrap items-center gap-2 rounded-lg border p-2 text-sm ${
                entry.is_primary ? 'border-[var(--primary)] bg-[var(--hover)]' : 'border-[var(--border)]'
              }`}
            >
              {entry.image?.url && <img src={entry.image.url} alt="" className="h-12 w-12 rounded object-cover" />}
              <span className="min-w-32 flex-1 truncate">{entry.image?.url ? `Imagen ${entry.id}` : 'Imagen'}</span>
              <Button
                type="button"
                variant="ghost"
                aria-pressed={entry.is_primary}
                aria-label={`${entry.is_primary ? 'Imagen principal' : 'Hacer principal'}: imagen ${entry.id}`}
                onClick={() => onEntryChange(entry.index, { is_primary: true })}
              >
                {entry.is_primary ? 'Principal' : 'Hacer principal'}
              </Button>
              <label className="flex items-center gap-2">
                <span className="sr-only">Orden de imagen {entry.index + 1}</span>
                <input
                  aria-label={`Orden de imagen ${entry.index + 1}`}
                  type="number"
                  min="0"
                  className="w-20 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-2 py-1"
                  value={entry.sort_order}
                  onChange={(event) => onEntryChange(entry.index, { sort_order: Number(event.target.value) })}
                />
              </label>
              <Button type="button" variant="danger" onClick={() => onEntryChange(entry.index, { remove: true })}>
                Quitar
              </Button>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}
