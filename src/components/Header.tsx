import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const { totalUnidades } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={close}>
          🥤 Batido Bar
        </Link>
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>
        <nav className={`nav ${open ? 'nav-open' : ''}`}>
          <NavLink to="/" end onClick={close}>Inicio</NavLink>
          <NavLink to="/productos" onClick={close}>Productos</NavLink>
          <NavLink to="/carrito" onClick={close} className="cart-link">
            Carrito
            {totalUnidades > 0 && <span className="badge">{totalUnidades}</span>}
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}