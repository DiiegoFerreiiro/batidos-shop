import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container section">
      <h1>Página no encontrada</h1>
      <Link to="/" className="btn">Ir al inicio</Link>
    </section>
  );
}