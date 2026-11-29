'use client';
import { useEffect, useState } from 'react';
import { getItem } from '@/app/api/utils/localStorage';
import { getOrderDetails } from '@/components/showOrdersReceiptsServer';
import { fixDecimal } from '@/lib/format';

// orderId: optional, defaults to the ORDER_ID saved at checkout
// title: heading shown above the order (e.g. "Invoice" in the warehouse)
export default function ShowOrderReceipt({
  orderId: orderIdProp,
  title = 'Order Details',
}) {
  const [orderDetails, setOrderDetails] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const orderId = orderIdProp ?? getItem('ORDER_ID');
    let ignore = false;
    const fetchData = async () => {
      const result = await getOrderDetails(orderId);
      if (ignore) return;
      setOrderDetails(result);
      setMounted(true);
    };
    fetchData();
    return () => {
      ignore = true;
    };
  }, [orderIdProp]);

  if (!mounted) return null; // Matches server render
  if (!orderDetails) {
    return <p className="pt-2 text-metal">Order not found.</p>;
  }

  const cust = orderDetails.customer;
  const items = orderDetails.items;
  const orderDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(orderDetails.created_at));

  return (
    <div className="space-y-6 text-ink">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
        <h2 className="text-lg font-black uppercase tracking-tight">{title}</h2>
        <p className="text-sm text-metal">
          Placed {orderDate} · Order{' '}
          <span className="font-bold text-ink">#{orderDetails.id}</span>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-line bg-surface p-4">
          <h3 className="label mb-2">Ship to</h3>
          <address className="space-y-0.5 text-sm not-italic">
            <p className="font-semibold">{cust.name}</p>
            <p>{cust.street}</p>
            <p>
              {cust.city}, {cust.zip_code}
            </p>
            <p className="text-metal">{cust.email}</p>
          </address>
        </section>

        <section className="rounded-lg border border-line bg-surface p-4">
          <h3 className="label mb-2">Order summary</h3>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-metal">Item(s) subtotal</dt>
              <dd>{fixDecimal(orderDetails.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-metal">Shipping &amp; handling</dt>
              <dd>{fixDecimal(orderDetails.shipping)}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-line pt-2 text-base font-black">
              <dt>Total</dt>
              <dd>{fixDecimal(orderDetails.total)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section>
        <h3 className="label mb-2">
          Items ({items.reduce((n, i) => n + Number(i.quantity), 0)})
        </h3>
        <ul className="divide-y divide-line rounded-lg border border-line bg-white">
          {items.map((i) => (
            <li key={i.part_number} className="flex items-center gap-4 p-3">
              {i.pictureURL ? (
                <img
                  src={i.pictureURL}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded border border-line bg-white object-contain"
                />
              ) : (
                <div className="h-16 w-16 shrink-0 rounded border border-line bg-surface" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{i.description}</p>
                <p className="text-xs text-metal">
                  Part #{i.part_number} · {fixDecimal(i.price)} × {i.quantity}
                </p>
              </div>
              <p className="font-black">{fixDecimal(i.price * i.quantity)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
