import { Suspense } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import { getAllProducts } from '@/server/services/catalog.service';

export const metadata = { title: 'All products' };

export default function ProductsPage({ searchParams }) {
  return (
    <main>
      <section>
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Shop parts
            </p>
            <h1 className="mt-2 text-3xl font-black uppercase tracking-tight sm:text-4xl">
              All products
            </h1>
          </div>

          <Suspense fallback={<p className="mt-4">Loading products...</p>}>
            <ProductList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
/* 
Jorge Ruiz
Citation: 
AI-Generated Code

Tool/Source:
Claude

Date:
11/30/2026

Prompt:
add filters to look products based in price and stock availability

Code/Resource Usage:
added required filters to look up products
*/

// Parse a price query param; returns null for blank/invalid/negative values.
function parsePrice(value) {
  if (value == null || String(value).trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

async function ProductList({ searchParams }) {
  const params = await searchParams;
  const category = params.category || '';
  const inStockOnly = params.inStock === '1';
  const sort = params.sort === 'price_asc' ? 'price_asc' : '';
  let minPrice = parsePrice(params.minPrice);
  let maxPrice = parsePrice(params.maxPrice);
  if (minPrice != null && maxPrice != null && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const allProducts = await getAllProducts();

  const categories = [];
  for (const p of allProducts) {
    if (!categories.includes(p.category)) {
      categories.push(p.category);
    }
  }
  categories.sort();

  const products = allProducts.filter((p) => {
    const price = Number(p.price);
    if (category && p.category !== category) return false;
    if (inStockOnly && !(Number(p.quantity) > 0)) return false;
    if (minPrice != null && price < minPrice) return false;
    if (maxPrice != null && price > maxPrice) return false;
    return true;
  });
  if (sort === 'price_asc') {
    products.sort((a, b) => Number(a.price) - Number(b.price));
  }

  // Build a URL that keeps the current filters but changes the category.
  const filterQuery = {};
  if (inStockOnly) filterQuery.inStock = '1';
  if (minPrice != null) filterQuery.minPrice = String(minPrice);
  if (maxPrice != null) filterQuery.maxPrice = String(maxPrice);
  if (sort) filterQuery.sort = sort;
  const hrefFor = (query) => {
    const qs = new URLSearchParams(query).toString();
    return qs ? `/allproducts?${qs}` : '/allproducts';
  };
  const categoryHref = (c) =>
    hrefFor(c ? { category: c, ...filterQuery } : filterQuery);

  const capsule = (active) =>
    `rounded-full border-2 px-4 py-1.5 text-sm font-bold uppercase tracking-wide transition-colors ${active ? `border-brand bg-brand text-ink` : 'border-line bg-white text-ink hover:border-ink'}`;
  return (
    <>
      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        <Link href={categoryHref('')} className={capsule(!category)}>
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={categoryHref(c)}
            className={capsule(category === c)}
          >
            {c}
          </Link>
        ))}
      </nav>

      <ProductFilters
        category={category}
        inStock={inStockOnly}
        minPrice={minPrice}
        maxPrice={maxPrice}
        sort={sort}
      />

      <p className="mt-4 text-sm text-metal">{products.length} products</p>

      {products.length === 0 ? (
        <p className="mt-6 text-metal">No products match these filters.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.number} product={p} />
          ))}
        </ul>
      )}
    </>
  );
}
