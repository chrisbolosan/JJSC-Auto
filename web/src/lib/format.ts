export function fixDecimal(n: number | string | null | undefined): string {
  return `$${Number(n ?? 0).toFixed(2)}`;
}
