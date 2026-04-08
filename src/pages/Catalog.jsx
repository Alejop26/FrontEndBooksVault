import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import BookCard from '../components/BookCard';

const CATS = [
  'Fiction', 'Fantasy', 'Sci-Fi', 'Mystery', 'Romance',
  'Technology', 'Business', 'Self-Help', 'History',
  'Classic', 'Biography', 'Science',
];

const SORTS = [
  ['', 'Relevancia'],
  ['rating', 'Mejor valorados'],
  ['price-asc', 'Precio: menor a mayor'],
  ['price-desc', 'Precio: mayor a menor'],
  ['newest', 'Más recientes'],
];

export default function Catalog() {
  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const get = (k, d = '') => searchParams.get(k) || d;
  const search = get('search');
  const category = get('category');
  const sort = get('sort');
  const page = +get('page', '1');

  useEffect(() => {
    setLoading(true);
    api.get('/products', { params: { search, category, sort, page, limit: 12 } })
      .then(({ data }) => { setBooks(data.products); setTotal(data.total); })
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  const set = (k, v) => {
    const p = new URLSearchParams(searchParams);
    v ? p.set(k, v) : p.delete(k);
    p.delete('page');
    setSearchParams(p);
  };

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh' }} className="page-enter">
      <div className="container py-5">

        <div className="d-flex align-items-baseline gap-3 mb-4 flex-wrap">
          <h1 style={{ fontSize: '2rem', marginBottom: 0 }}>Catálogo</h1>
          <span style={{ color: 'var(--clr-muted)', fontSize: '0.9rem' }}>{total} libros</span>
        </div>

        {/* Search + sort */}
        <div className="d-flex gap-3 mb-4 flex-wrap">
          <div className="position-relative flex-grow-1" style={{ maxWidth: 420 }}>
            <i className="bi bi-search position-absolute"
              style={{ left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--clr-muted)' }}></i>
            <input
              className="bv-input"
              style={{ paddingLeft: 36 }}
              placeholder="Buscar por título, autor o tema…"
              value={search}
              onChange={e => set('search', e.target.value)}
            />
          </div>
          <select
            className="bv-input"
            style={{ width: 220 }}
            value={sort}
            onChange={e => set('sort', e.target.value)}>
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>

        {/* Category chips */}
        <div className="d-flex flex-wrap gap-2 mb-5">
          <button className={`chip ${!category ? 'active' : ''}`} onClick={() => set('category', '')}>
            Todos
          </button>
          {CATS.map(c => (
            <button
              key={c}
              className={`chip ${category === c ? 'active' : ''}`}
              onClick={() => set('category', category === c ? '' : c)}>
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: 'var(--clr-accent)' }}></div>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-5">
            <p style={{ fontSize: '3rem' }}>📭</p>
            <h4 style={{ color: 'var(--clr-muted)' }}>Sin resultados</h4>
            <button
              className="btn mt-2"
              style={{ border: '1.5px solid var(--clr-accent)', color: 'var(--clr-accent)', borderRadius: 8 }}
              onClick={() => setSearchParams({})}>
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="row">
            {books.map(b => <BookCard key={b._id} book={b} />)}
          </div>
        )}

        {/* Pagination */}
        {total > 12 && (
          <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
            {[...Array(Math.ceil(total / 12))].map((_, i) => (
              <button key={i}
                onClick={() => set('page', i + 1)}
                className="btn btn-sm"
                style={{
                  background: page === i + 1 ? 'var(--clr-accent)' : 'white',
                  color: page === i + 1 ? 'white' : 'var(--clr-text)',
                  border: '1.5px solid var(--clr-border)',
                  borderRadius: 8, width: 36, height: 36, fontWeight: 500,
                }}>
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
