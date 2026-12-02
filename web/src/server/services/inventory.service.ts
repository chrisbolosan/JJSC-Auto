import { getAllProducts } from './catalog.service';

export async function getAllWarehouse() {
  const products = await getAllProducts();

  return products.map((p) => ({
    number: p.number,
    description: p.description,
    price: p.price,
    weight: p.weight,
    quantity: p.quantity,
    category: p.category,
  }));
}
