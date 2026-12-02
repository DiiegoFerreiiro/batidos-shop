import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import PriceTag from './PriceTag';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <article className="card">
      <Link to={`/productos/${product.id}`} className="card-img">
        {product.precioOferta !== undefined && <span className="ribbon">Oferta</span>}
        <img src={product.imagen} alt={product.nombre} loading="lazy" />
      </Link>
      <div className="card-body">
        <span className="tag">{product.categoria}</span>
        <h3>
          <Link to={`/productos/${product.id}`}>{product.nombre}</Link>
        </h3>
        <p className="muted clamp">{product.descripcion}</p>
        <div className="card-footer">
          <PriceTag product={product} />
          <button className="btn btn-small" onClick={() => addItem(product.id)}>
            Añadir
          </button>
        </div>
      </div>
    </article>
  );
}