import { supabaseAdmin } from '../db/supabase';
import { getAllParts } from '../db/legacy';

export async function getAllProducts() {
  const [parts, quantity, categories] = await Promise.all([
    getAllParts(),
    supabaseAdmin.from('inventory').select('part_number, quantity'),
    supabaseAdmin.from('part_categories').select('part_number, category'),
  ]);

  if (quantity.error) {
    throw new Error(`db error: ${quantity.error.message}`);
  }
  if (categories.error) {
    throw new Error(`db error: ${categories.error.message}`);
  }

  return parts.map((part) => {
    const stockRow = quantity.data.find((s) => s.part_number === part.number);
    const categoryRow = categories.data.find(
      (c) => c.part_number === part.number,
    );

    return {
      ...part,
      quantity: stockRow ? stockRow.quantity : 0,
      category: categoryRow ? categoryRow.category : 'Other',
    };
  });
}
