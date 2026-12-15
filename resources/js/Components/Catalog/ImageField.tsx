import { FieldError } from '@/Components/Common/FieldError';
import { Label } from '@/Components/ui/Label';
import { FilePreview } from './FilePreview';

type Props = {
  id: string;
  label: string;
  existingUrl?: string | null;
  file?: File;
  error?: string;
  onChange: (file?: File) => void;
};

const previewClass = 'mt-2 h-24 w-24 rounded-lg border border-[var(--border)] object-cover bg-[var(--panel-alt)]';

export function ImageField({ id, label, existingUrl, file, error, onChange }: Props) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="mt-1 block w-full text-sm"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(event) => onChange(event.target.files?.[0])}
      />
      {file ? (
        <FilePreview file={file} alt={`Vista previa de ${label.toLowerCase()}`} className={previewClass} />
      ) : (
        existingUrl && (
          <img
            src={existingUrl}
            alt={`Imagen de ${label.toLowerCase()}`}
            width={96}
            height={96}
            decoding="async"
            className={previewClass}
          />
        )
      )}
      <FieldError id={`${id}-err`} message={error} />
    </div>
  );
}
