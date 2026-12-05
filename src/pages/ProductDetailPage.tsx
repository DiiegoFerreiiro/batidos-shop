import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../data/products';
import PriceTag from '../components/PriceTag';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(Number(id));

  if (!product) {
    return (
      <section className="container section">
        <h1>Batido no encontrado</h1>
        <Link to="/productos" className="btn">Volver a productos</Link>
      </section>
    );
  }

  return (
    <section className="container section">
      <p><Link to="/productos">← Volver a productos</Link></p>
      <div className="detail">
        <img className="detail-img" src={product.imagen} alt={product.nombre} />
        <div>
          <span className="tag">{product.categoria}</span>
          <h1>{product.nombre}</h1>
          <p className="detail-price"><PriceTag product={product} /></p>
          <p>{product.descripcionLarga}</p>

          <dl className="specs">
            <dt>Tamaño</dt><dd>{product.tamanoMl} ml</dd>
            <dt>Calorías</dt><dd>{product.calorias} kcal</dd>
            <dt>Ingredientes</dt><dd>{product.ingredientes.join(', ')}</dd>
            <dt>Vegano</dt><dd>{product.vegano ? 'Sí' : 'No'}</dd>
            <dt>Sin lactosa</dt><dd>{product.sinLactosa ? 'Sí' : 'No'}</dd>
            <dt>Disponibles</dt><dd>{product.stock} uds.</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}