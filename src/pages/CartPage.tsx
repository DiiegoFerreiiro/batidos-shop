import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById, precioFinal } from '../data/products';
import { formatEUR } from '../utils';
import ConfirmDialog from '../components/ConfirmDialog';

export default function CartPage() {
  const { items, totalPrecio, totalUnidades, increase, decrease, removeItem, clear } = useCart();
  const [toRemove, setToRemove] = useState<number | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  if (items.length === 0) {
    return (
      <section className="container section">
        <h1>Tu carrito</h1>
        <p className="empty">Tu carrito está vacío.</p>
        <Link to="/productos" className="btn">Explorar batidos</Link>
      </section>
    );
  }

  const removing = toRemove !== null ? getProductById(toRemove) : undefined;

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
                <span className="muted">{formatEUR(precioFinal(p))} / ud.</span>
              </div>
              <div className="qty" aria-label={`Cantidad de ${p.nombre}`}>
                <button className="btn btn-ghost btn-small" onClick={() => decrease(p.id)}
                  disabled={item.cantidad <= 1} aria-label="Disminuir cantidad">−</button>
                <span>{item.cantidad}</span>
                <button className="btn btn-ghost btn-small" onClick={() => increase(p.id)}
                  disabled={item.cantidad >= p.stock} aria-label="Aumentar cantidad">+</button>
              </div>
              <span className="cart-subtotal">{formatEUR(precioFinal(p) * item.cantidad)}</span>
              <button className="btn btn-danger btn-small" onClick={() => setToRemove(p.id)}>
                Eliminar
              </button>
            </li>
          );
        })}
      </ul>

      <div className="cart-summary">
        <p>{totalUnidades} {totalUnidades === 1 ? 'producto' : 'productos'}</p>
        <p className="total">Total: {formatEUR(totalPrecio)}</p>
        <div className="cart-actions">
          <button className="btn btn-ghost" onClick={() => setConfirmClear(true)}>Vaciar carrito</button>
          <Link to="/productos" className="btn btn-ghost">Seguir comprando</Link>
        </div>
      </div>

      <ConfirmDialog
        open={toRemove !== null}
        title="Eliminar producto"
        message={`¿Seguro que quieres eliminar «${removing?.nombre ?? ''}» del carrito?`}
        confirmLabel="Eliminar"
        onCancel={() => setToRemove(null)}
        onConfirm={() => {
          if (toRemove !== null) removeItem(toRemove);
          setToRemove(null);
        }}
      />
      <ConfirmDialog
        open={confirmClear}
        title="Vaciar carrito"
        message="¿Seguro que quieres eliminar todos los productos del carrito?"
        confirmLabel="Vaciar"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clear();
          setConfirmClear(false);
        }}
      />
    </section>
  );
}