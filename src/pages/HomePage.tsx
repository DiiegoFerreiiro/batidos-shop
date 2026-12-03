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

      <section className="container section info-grid">
        <div className="info-card">
          <h2>Visítanos</h2>
          <p>Rúa do Batido, 12 · 15001 A Coruña</p>
          <p>Lunes a sábado · 9:30 – 21:30</p>
          <p>Teléfono: <a href="tel:+34000000000">000 00 00 00</a></p>
          <p>
            Síguenos:{' '}
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a> ·{' '}
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a> ·{' '}
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
          </p>
        </div>
        <div className="map">
          <iframe
            title="Mapa de la tienda"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-8.42%2C43.35%2C-8.38%2C43.38&layer=mapnik"
          />
        </div>
      </section>
    </>
  );
}