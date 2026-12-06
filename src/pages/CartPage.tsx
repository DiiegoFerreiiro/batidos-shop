import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById, precioFinal } from '../data/products';
import { formatEUR } from '../utils';

export default function CartPage() {
  const { items, totalPrecio, totalUnidades } = useCart();

  if (items.length === 0) {
    return (
      <section className="container section">
        <h1>Tu carrito</h1>
        <p className="empty">Tu carrito está vacío.</p>
        <Link to="/productos" className="btn">Explorar batidos</Link>
      </section>
    );
  }

  return (
    <section className="container section">
      <h1>Tu carrito</h1>
      <ul className="cart-list">
        {items.map((item) => {
          const p = getProductById(item.productId);
          if (!p) return null;
          return (
            <li key={p.id} className="cart-item">
              <img src={p.imagen} alt={p.nombre} />
              <div className="cart-info">
                <Link to={`/productos/${p.id}`}><strong>{p.nombre}</strong></Link>
                <span className="muted">{formatEUR(precioFinal(p))} / ud. · Cantidad: {item.cantidad}</span>
              </div>
              <span className="cart-subtotal">{formatEUR(precioFinal(p) * item.cantidad)}</span>
            </li>
          );
        })}
      </ul>

      <div className="cart-summary">
        <p>{totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}</p>
        <p className="total">Total: {formatEUR(totalPrecio)}</p>
        <Link to="/productos" className="btn btn-ghost">Seguir comprando</Link>
      </div>
    </section>
  );
}