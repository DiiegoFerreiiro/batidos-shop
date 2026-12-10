import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products, getProductById, descuento } from '../data/products';
import { useCart } from '../context/CartContext';
import PriceTag from '../components/PriceTag';
import ProductCard from '../components/ProductCard';
import { formatEUR } from '../utils';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(Number(id));
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="container section">
        <h1>Batido no encontrado</h1>
        <Link to="/productos" className="btn">Volver a productos</Link>
      </section>
    );
  }

  const relacionados = products
    .filter((p) => p.categoria === product.categoria && p.id !== product.id)
    .slice(0, 4);

  const enCarrito = items.find((i) => i.productId === product.id)?.cantidad ?? 0;
  const agotado = enCarrito >= product.stock;

  const onAdd = () => {
    addItem(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="container section">
      <p><Link to="/productos">← Volver a productos</Link></p>
      <div className="detail">
        <img className="detail-img" src={product.imagen} alt={product.nombre} />
        <div>
          <span className="tag">{product.categoria}</span>
          <h1>{product.nombre}</h1>
          <p className="detail-price"><PriceTag product={product} /></p>
          {product.precioOferta !== undefined && (
            <p className="ok">
              Ahorras {formatEUR(product.precio - product.precioOferta)} ({descuento(product)}%)
            </p>
          )}
          <p>{product.descripcionLarga}</p>

          <dl className="specs">
            <dt>Tamaño</dt><dd>{product.tamanoMl} ml</dd>
            <dt>Calorías</dt><dd>{product.calorias} kcal</dd>
            <dt>Ingredientes</dt><dd>{product.ingredientes.join(', ')}</dd>
            <dt>Vegano</dt><dd>{product.vegano ? 'Sí' : 'No'}</dd>
            <dt>Sin lactosa</dt><dd>{product.sinLactosa ? 'Sí' : 'No'}</dd>
            <dt>Disponibles</dt><dd>{product.stock} uds.</dd>
          </dl>

          <button className="btn" onClick={onAdd} disabled={agotado}>
            {agotado ? 'Máximo en el carrito' : 'Añadir al carrito'}
          </button>
          {added && <span className="ok" role="status"> ✓ Añadido al carrito</span>}
          {enCarrito > 0 && (
            <p className="muted">
              Tienes {enCarrito} en el carrito. <Link to="/carrito">Ir al carrito</Link>
            </p>
          )}
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="related">
          <h2>Más batidos de {product.categoria}</h2>
          <div className="grid">
            {relacionados.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}