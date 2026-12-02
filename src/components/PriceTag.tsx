import type { Product } from '../types';
import { formatEUR } from '../utils';

export default function PriceTag({ product }: { product: Product }) {
  if (product.precioOferta === undefined) {
    return <span className="price">{formatEUR(product.precio)}</span>;
  }
  return (
    <span className="price">
      <span className="price-old">{formatEUR(product.precio)}</span>
      <span className="price-offer">{formatEUR(product.precioOferta)}</span>
    </span>
  );
}