/* 
Jorge Ruiz
Citation: 
AI-Generated Code

Tool/Source:
Claude

Date:
11/14/2026

Prompt:
create a component where you can look products based in price and stock availability
Code/Resource Usage:
component for allproducts filters
*/
'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

const PRICE_DEBOUNCE_MS = 400;

// Filter bar for /allproducts. Every change updates the URL right away
// (price fields wait until typing pauses), and the server page re-filters.
export default function ProductFilters({
  category,
  inStock,
  minPrice,
  maxPrice,
  sort,
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [filters, setFilters] = useState({
    inStock,
    minPrice: minPrice ?? '',
    maxPrice: maxPrice ?? '',
    sort,
  });
  const debounceRef = useRef(null);

  useEffect(() => () => clearTimeout(debounceRef.current), []);

  function navigate(next) {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (next.inStock) params.set('inStock', '1');
    if (String(next.minPrice).trim() !== '') params.set('minPrice', next.minPrice);
    if (String(next.maxPrice).trim() !== '') params.set('maxPrice', next.maxPrice);
    if (next.sort) params.set('sort', next.sort);
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/allproducts?${qs}` : '/allproducts', {
        scroll: false,
      });
    });
  }

  function update(changes, { debounce = false } = {}) {
    const next = { ...filters, ...changes };
    setFilters(next);
    clearTimeout(debounceRef.current);
    if (debounce) {
      debounceRef.current = setTimeout(() => navigate(next), PRICE_DEBOUNCE_MS);
    } else {
      navigate(next);
    }
  }

  const filtersActive =
    filters.inStock ||
    String(filters.minPrice).trim() !== '' ||
    String(filters.maxPrice).trim() !== '' ||
    filters.sort !== '';

  return (
    <div
      role="search"
      aria-label="Filter products"
      aria-busy={isPending}
      className="mt-4 flex flex-wrap items-end gap-4 rounded border border-line bg-surface p-4"
    >
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={(e) => update({ inStock: e.target.checked })}
        />
        Hide out-of-stock
      </label>

      <label className="flex flex-col text-sm font-semibold">
        Min price ($)
        <input
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={filters.minPrice}
          onChange={(e) => update({ minPrice: e.target.value }, { debounce: true })}
          placeholder="0"
          className="input mt-1 w-28"
        />
      </label>

      <label className="flex flex-col text-sm font-semibold">
        Max price ($)
        <input
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={filters.maxPrice}
          onChange={(e) => update({ maxPrice: e.target.value }, { debounce: true })}
          placeholder="Any"
          className="input mt-1 w-28"
        />
      </label>

      <label className="flex flex-col text-sm font-semibold">
        Sort by
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="input mt-1 w-48"
        >
          <option value="">Default</option>
          <option value="price_asc">Price: low to high</option>
        </select>
      </label>

      {filtersActive && (
        <button
          type="button"
          onClick={() =>
            update({ inStock: false, minPrice: '', maxPrice: '', sort: '' })
          }
          className="btn-secondary"
        >
          Clear filters
        </button>
      )}

      {isPending && <span className="text-sm text-metal">Updating…</span>}
    </div>
  );
}
