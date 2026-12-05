import Card from '@/components/Card';
import UpdateItem from '@/components/UpdateItem';
import GoToCart from '@/components/GoToCart';
import { fixDecimal } from '@/lib/format';

export default function ProductCard({ product, eager = false }) {
  return (
    <li>
      <Card
        title={product.description}
        showImage
        image={product.pictureURL}
        eager={eager}
      >
        <GoToCart itemName={String(product.number)} />
        <p className="text-sm text-metal">Part #{product.number}</p>
        <p className="mt-2 text-lg font-black text-ink">
          {fixDecimal(product.price)}
        </p>
        <p className="text-sm text-metal">{product.weight} lbs</p>
        <p
          className={`mt-1 text-sm font-semibold ${product.quantity > 0 ? 'text-ok' : 'error-text'}`}
        >
          {product.quantity > 6
            ? `${product.quantity} in stock`
            : product.quantity > 0
            ? `${product.quantity} in stock` : 'out of stock'}
          <br></br>

          {6 > product.quantity & product.quantity > 0 ? `low stock` : ''}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <UpdateItem
            itemName={String(product.number)}
            itemStock={Number(product.quantity)}
          />
        </div>
      </Card>
    </li>
  );
}
