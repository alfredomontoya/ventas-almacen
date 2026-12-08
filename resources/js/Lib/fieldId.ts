/**
 * Derives a DOM id for a form field so labels, error summaries and
 * `aria-describedby` references always agree on the same value.
 */
export function fieldId(field: string): string {
  return `field-${field.replace(/[^a-zA-Z0-9_-]+/g, '-')}`;
}
