import type { useForm } from '@inertiajs/react';
import { FieldError } from '@/Components/Common/FieldError';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import type { Option } from '@/Components/Catalog/types';
import type { ProductFormValues } from './types';

export type ProductForm = ReturnType<typeof useForm<ProductFormValues>>;

type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: 'text' | 'number';
  step?: string;
  min?: string;
  required?: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
};

export function TextField({
  id,
  label,
  value,
  error,
  type = 'text',
  step,
  min,
  required,
  placeholder,
  onChange
}: TextFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        step={step}
        min={min}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  options,
  error,
  onChange
}: {
  id: string;
  label: string;
  value: string;
  options: Option[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        <option value="">Sin especificar</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </Select>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
