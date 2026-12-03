'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { ShoppingCart } from 'lucide-react';
type NavLink = { href: string; label: string };

type NavBarProps = {
  brand?: string;
  links?: NavLink[];
  homeHREF?: string;
  showCart?: boolean;
};

// Total quantity of parts in the cart. Cart entries live in localStorage as
// partNumber -> quantity; other keys (e.g. ORDER_ID) are ignored.
function getCartCount() {
  let count = 0;
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key === null || !/^\d+$/.test(key)) continue;
    const qty = Number(window.localStorage.getItem(key));
    if (Number.isFinite(qty) && qty > 0) count += qty;
  }
  return count;
}

function subscribeCart(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function useCartCount() {
  return useSyncExternalStore(subscribeCart, getCartCount, () => 0);
}

const defaultLinks: NavLink[] = [{ href: '/allproducts', label: 'Shop Parts' }];

export default function NavBar({
  brand = 'JJSC Auto',
  links = defaultLinks,
  homeHREF = '/',
  showCart = true,
}: NavBarProps) {
  const pathName = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useCartCount();

  function isActive(href: string) {
    return pathName === href || pathName.startsWith(`${href}/`);
  }
  return (
    <header className="bg-ink text-white">
      <div className="h-1 bg-brand" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href={homeHREF}
          onClick={() => setMenuOpen(false)}
          className="text-xl font-extrabold uppercase tracking-wide"
        >
          <span className="rounded-sm bg-brand px-1.5 py-0.5 text-ink">
            JJSC
          </span>
          <span className="px-2">
            {brand.replace(/^JJSC\s*/i, '') || 'Auto'}
          </span>
        </Link>
        {showCart && (
          <Link
            href="/checkout"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            title="Cart"
            className="rounded p-2 transition-colors hover:text-brand"
          >
            <span className="relative block">
              <ShoppingCart size={24} aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold leading-none text-ink"
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </span>
          </Link>
        )}
      </div>

      <nav className="flex-1 page">
        <ul className="flex gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block rounded px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                  isActive(link.href)
                    ? 'text-brand'
                    : 'text-line hover:bg-ink-light hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div id="promo" className="bg-brand p-4 text-ink rounded-xl mx-auto">
          <p>
            <strong>Free shipping on orders over $250</strong>
          </p>
        </div>
      </nav>
    </header>
  );
}
