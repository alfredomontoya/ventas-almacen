import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { FieldError } from '@/Components/Common/FieldError';
import { Input } from '@/Components/ui/Input';
import { Label } from '@/Components/ui/Label';
import { Select } from '@/Components/ui/Select';
import { fieldId } from '@/Lib/fieldId';

export type SelectOption = { value: string; label: string };

function FieldLabel({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <Label htmlFor={id}>
      {label}
      {required ? (
        <span aria-hidden="true" className="text-[var(--danger)]">
          {' '}
          *
        </span>
      ) : null}
    </Label>
  );
}

type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'value' | 'onChange' | 'aria-invalid' | 'aria-describedby'
> & {
  field: string;
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  error?: string;
};

export function TextField({ field, label, value, onChange, error, required, ...rest }: TextFieldProps) {
  const id = fieldId(field);
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        required={required}
        {...rest}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

type TextareaFieldProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'id' | 'value' | 'onChange' | 'aria-invalid' | 'aria-describedby'
> & {
  field: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export function TextareaField({
  field,
  label,
  value,
  onChange,
  error,
  rows = 4,
  required,
  ...rest
}: TextareaFieldProps) {
  const id = fieldId(field);
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        required={required}
        className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--panel-alt)] px-3 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-disabled)] transition-[border-color,box-shadow] duration-150 focus-visible:border-[var(--ring)] focus-visible:outline-2 focus-visible:outline-[var(--ring)] sm:text-sm"
        {...rest}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

type SelectFieldProps = {
  field: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
};

export function SelectField({
  field,
  label,
  value,
  options,
  onChange,
  error,
  placeholder,
  required
}: SelectFieldProps) {
  const id = fieldId(field);
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <Select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        required={required}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

type CheckboxFieldProps = {
  field: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
};

export function CheckboxField({ field, label, checked, onChange, error }: CheckboxFieldProps) {
  const id = fieldId(field);
  const errorId = `${id}-error`;

  return (
    <div>
      <label className="flex items-center gap-2 text-sm" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="h-4 w-4 rounded border-[var(--input-border)] accent-[var(--primary)]"
        />
        {label}
      </label>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

type FieldGroupProps = {
  legend: string;
  children: ReactNode;
  id?: string;
};

export function FieldGroup({ legend, children, id }: FieldGroupProps) {
  return (
    <fieldset
      id={id}
      tabIndex={id ? -1 : undefined}
      className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--panel-alt)] p-4"
    >
      <legend className="px-1 text-sm font-medium">{legend}</legend>
      {children}
    </fieldset>
  );
}
