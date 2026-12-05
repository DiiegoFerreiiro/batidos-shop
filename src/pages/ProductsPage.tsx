import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const visible = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changePage = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="container section">
      <h1>Nuestros batidos</h1>
      <p className="muted">{products.length} resultados</p>

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />

      <div className="grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
    </section>
  );
}