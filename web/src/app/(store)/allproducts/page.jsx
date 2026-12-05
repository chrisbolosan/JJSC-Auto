import { Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import ProductCardShell from '@/components/ProductCardShell';
import ProductFilters from '@/components/ProductFilters';
import { getAllProducts } from '@/server/services/catalog.service';
import Link from 'next/link';

export const metadata = { title: 'All products' };

const PAGE_SIZE = 8;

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

          <Suspense fallback={<ProductCardShell />}>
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

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  let page = Number(params.page) || 1;
  if (page < 1) {
    page = 1;
  }
  if (page > totalPages) {
    page = totalPages;
  }

  const start = (page - 1) * PAGE_SIZE;
  const pageProducts = products.slice(start, start + PAGE_SIZE);

  function pageJump(pageNumber) {
    const queryParamLink = new URLSearchParams();
    if (category) queryParamLink.set('category', category);
    if (inStockOnly) queryParamLink.set('inStock', '1');
    if (minPrice != null) queryParamLink.set('minPrice', minPrice);
    if (maxPrice != null) queryParamLink.set('maxPrice', maxPrice);
    if (sort) queryParamLink.set('sort', sort);
    queryParamLink.set('page', pageNumber);

    return `/allproducts?${queryParamLink.toString()}`;
  }
  return (
    <>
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
          {pageProducts.map((p, index) => (
            <ProductCard key={p.number} product={p} eager={index < 4} />
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <nav
          id="product-pages-nav"
          className="mt-8 flex items-center justify-center gap-4"
        >
          {page > 1 ? (
            <Link
              href={pageJump(page - 1)}
              scroll={false}
              className="btn-secondary"
            >
              Previous
            </Link>
          ) : (
            <span className="btn-secondary opacity-50">Previous</span>
          )}
          <span className="text-sm text-metal">
            {' '}
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={pageJump(page + 1)}
              scroll={false}
              className="btn-secondary"
            >
              Next
            </Link>
          ) : (
            <span className="btn-secondary opacity-50">Next</span>
          )}
        </nav>
      )}
    </>
  );
}
