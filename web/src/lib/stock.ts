export const LOW_STOCK_LIMIT = 5;

export function lowStockTrack(quantity: number) {
  return quantity <= LOW_STOCK_LIMIT;
}
