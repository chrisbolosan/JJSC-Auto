'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useLocalStorageNumber } from '@/components/UpdateItem';

// Cart icon pinned to the card's top-right corner, shown only when this part is in the cart.
export default function GoToCart({ itemName }) {
  const [inCart] = useLocalStorageNumber(itemName, 0);
  if (inCart <= 0) return null;

  return (
    <Link
      href="/checkout"
      aria-label="Go to cart"
      title="Go to cart"
      className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-ink shadow transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <ShoppingCart className="h-5 w-5" aria-hidden="true" />
    </Link>
  );
}
