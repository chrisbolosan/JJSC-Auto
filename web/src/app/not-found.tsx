import Link from 'next/link';

export default function NotFound() {
  // console.log('404');
  return (
    <main className="page">
      <h1 className="page-title">404 - Page not found</h1>
      <p className="mt-4">We couldn&apos;t find that page.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </main>
  );
}
