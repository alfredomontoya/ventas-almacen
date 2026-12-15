export function normalizePrefix(name: string): string {
  const ascii = name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toUpperCase();
  const parts = ascii
    .replace(/[^A-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  let letters = '';
  for (const part of parts) {
    if (!/[A-Z]/.test(part)) continue;
    letters += part.replace(/[^A-Z]/g, '');
    if (letters.length >= 3) break;
  }
  if (!letters) letters = ascii.replace(/[^A-Z0-9]/g, '') || 'PRD';
  return (letters.slice(0, 3) || 'PRD').padEnd(3, 'X');
}

export function buildProductCodes(args: {
  categoryName?: string;
  brandName?: string;
  sequence?: number;
}): { code: string; sku: string } | null {
  if (!args.categoryName) return null;
  const cat = normalizePrefix(args.categoryName);
  const brand = args.brandName ? normalizePrefix(args.brandName) : 'GEN';
  const seq = String(args.sequence ?? 1).padStart(4, '0');
  return { code: `${cat}-${seq}`, sku: `${brand}-${cat}-${seq}` };
}
