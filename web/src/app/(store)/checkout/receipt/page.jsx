import Link from 'next/link';
import ShowOrderReceipt from '@/components/ShowOrderReceipt';

export const metadata = { title: 'Order confirmation' };

export default function Receipt() {
  return (
    <main>
      <div className="page max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">
          Order confirmed
        </p>
        <h1 className="page-title mt-2">Thanks for your order</h1>
        <span className="accent-bar" />
        <p className="mt-4 text-sm text-metal">
          A confirmation has been sent to your email.
        </p>

        <div className="mt-8 rounded-lg border border-line bg-white p-4 sm:p-6">
          <ShowOrderReceipt />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/allproducts" className="btn-primary">
            Continue shopping
          </Link>
          <Link href="/" className="btn-secondary">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
