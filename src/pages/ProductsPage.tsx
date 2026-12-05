import { useMemo, useState, type FormEvent } from 'react';
import { products } from '../data/products';
import { normalize } from '../utils';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return products;
    return products.filter(
      (p) => normalize(p.nombre).includes(q) || normalize(p.descripcion).includes(q),
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    setQuery(input);
    setPage(1);
  };
  const onClear = () => {
    setInput('');
    setQuery('');
    setPage(1);
  };
  const changePage = (p: number) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="container section">
      <h1>Nuestros batidos</h1>
      <form className="search" onSubmit={onSearch} role="search">
        <input
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Buscar por nombre o descripción…"
          aria-label="Buscar batidos"
        />
        <button type="submit" className="btn">Buscar</button>
        {query && (
          <button type="button" className="btn btn-ghost" onClick={onClear}>
            Limpiar
          </button>
        )}
      </form>

      <p className="muted">
        {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
        {query && <> para «{query}»</>}
      </p>

      <Pagination page={current} totalPages={totalPages} onChange={changePage} />

      {visible.length === 0 ? (
        <p className="empty">No hemos encontrado ningún batido con ese texto.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <Pagination page={current} totalPages={totalPages} onChange={changePage} />
    </section>
  );
}