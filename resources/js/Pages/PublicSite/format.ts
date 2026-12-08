const currency = new Intl.NumberFormat('es-BO', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function money(value: string | number): string {
  const amount = typeof value === 'string' ? Number(value) : value;

  return `Bs ${currency.format(Number.isFinite(amount) ? amount : 0)}`;
}

export function whatsappUrl(phone: string): string {
  const digits = phone.replace(/\D/g, '');

  return `https://wa.me/${digits}`;
}
