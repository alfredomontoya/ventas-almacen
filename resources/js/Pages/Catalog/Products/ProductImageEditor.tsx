import { Button } from '@/Components/ui/Button';
import { FieldError } from '@/Components/Common/FieldError';
import { FilePreview } from '@/Components/Catalog/FilePreview';
import { Label } from '@/Components/ui/Label';
import type { ProductFormValues, ProductImageRecord } from './types';

type Entry = ProductFormValues['image_entries'][number];

type Props = {
  existing: ProductImageRecord[];
  entries: Entry[];
  files: File[];
  errors: Record<string, string>;
  onEntryChange: (index: number, patch: Partial<Entry>) => void;
  onFilesChange: (files: File[]) => void;
};

function NewImage({ file }: { file: File }) {
  return (
    <li className="flex items-center gap-2 text-sm">
      <FilePreview file={file} alt="Vista previa" className="h-12 w-12 rounded object-cover" />
      <span className="truncate">{file.name}</span>
    </li>
  );
}

export function ProductImageEditor({ existing, entries, files, errors, onEntryChange, onFilesChange }: Props) {
  const activeEntries = entries.map((entry, index) => ({ ...entry, image: existing[index] }));

  return (
    <fieldset className="space-y-3 rounded-md border border-[var(--border)] p-3">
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
      </div>
      {files.length > 0 && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {files.map((file, index) => (
            <NewImage key={`${file.name}-${index}`} file={file} />
          ))}
        </ul>
      )}
      <ul className="space-y-2">
        {activeEntries.map((entry, index) => (
          <li key={entry.id} className="flex flex-wrap items-center gap-2 text-sm">
            {entry.image?.url && <img src={entry.image.url} alt="" className="h-12 w-12 rounded object-cover" />}
            <span className="min-w-32 flex-1 truncate">{entry.image?.url ? `Imagen ${entry.id}` : 'Imagen'}</span>
            <Button
              type="button"
              variant="ghost"
              aria-pressed={entry.is_primary}
              onClick={() => onEntryChange(index, { is_primary: true })}
            >
              {entry.is_primary ? 'Principal' : 'Hacer principal'}
            </Button>
            <input
              aria-label={`Orden de imagen ${index + 1}`}
              type="number"
              min="0"
              className="w-20 rounded-md border border-[var(--border)] bg-[var(--panel)] px-2 py-1"
              value={entry.sort_order}
              onChange={(event) => onEntryChange(index, { sort_order: Number(event.target.value) })}
            />
            <Button type="button" variant="danger" onClick={() => onEntryChange(index, { remove: true })}>
              Quitar
            </Button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
