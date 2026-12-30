import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-32">
          <h1 className="max-w-2xl text-4xl font-black uppercase tracking-tight sm:text-5xl md:text-7xl">
            Find the right part, fast.
          </h1>
          <p className="mt-6 text-lg text-metal">
            Browse our full catalog with live stock and prices.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/allproducts" className="btn-primary">
              Shop parts
            </Link>
            <Link href="/checkout" className="btn-secondary">
              View cart
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
