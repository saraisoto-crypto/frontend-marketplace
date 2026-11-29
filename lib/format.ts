const priceFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formatea un precio como "S/ 1,599.90". Acepta number o string (p. ej. Decimal serializado). */
export function formatPrice(value: number | string | null | undefined): string {
  const n = Number(value);
  return `S/ ${priceFormatter.format(Number.isFinite(n) ? n : 0)}`;
}
