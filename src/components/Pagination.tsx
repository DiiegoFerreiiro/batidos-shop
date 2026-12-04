interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="pagination" aria-label="Paginación">
      <button className="btn btn-ghost btn-small" disabled={page === 1} onClick={() => onChange(page - 1)}>
        ← Anterior
      </button>
      {pages.map((p) => (
        <button
          key={p}
          className={`btn btn-small ${p === page ? '' : 'btn-ghost'}`}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        className="btn btn-ghost btn-small"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Siguiente →
      </button>
    </nav>
  );
}