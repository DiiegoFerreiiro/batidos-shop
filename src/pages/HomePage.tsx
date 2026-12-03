import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const destacados = products.filter((p) => p.destacado).slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Batidos naturales, hechos al momento</h1>
            <p>
              En Batido Bar preparamos cada batido con fruta fresca de temporada, sin conservantes ni
              colorantes. Frutales, detox, proteicos, superfoods y postres para todos los gustos.
            </p>
            <Link to="/productos" className="btn">Ver todos los batidos</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Batidos destacados</h2>
        <div className="grid">
          {destacados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}