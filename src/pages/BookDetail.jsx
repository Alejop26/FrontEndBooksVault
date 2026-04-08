import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setBook(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border" style={{ color: 'var(--clr-accent)' }}></div>
    </div>
  );

  if (!book) return (
    <div className="container py-5 text-center">
      <h3>Libro no encontrado</h3>
      <Link to="/catalog"
        className="btn mt-3"
        style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8 }}>
        Volver al catálogo
      </Link>
    </div>
  );

  const disc = book.originalPrice ? Math.round((1 - book.price / book.originalPrice) * 100) : null;

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh' }} className="page-enter">
      <div className="container py-5">

        <Link to="/catalog"
          style={{ color: 'var(--clr-muted)', fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          ← Volver al catálogo
        </Link>

        <div className="row g-5 mt-1">

          {/* Cover */}
          <div className="col-md-4 text-center">
            <img
              src={book.cover}
              alt={book.title}
              style={{ maxWidth: 260, width: '100%', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
              onError={e => { e.target.src = `https://via.placeholder.com/260x380/e8e4dc/6b6b6b?text=Sin+imagen`; }}
            />
          </div>

          {/* Info */}
          <div className="col-md-8">
            <span className="chip active mb-2" style={{ cursor: 'default' }}>{book.category}</span>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', marginTop: 8 }}>{book.title}</h1>
            <p style={{ color: 'var(--clr-muted)', fontSize: '1.05rem' }}>
              por <strong>{book.author}</strong>
            </p>

            {/* Rating */}
            <div className="d-flex align-items-center gap-2 mb-3">
              {[1, 2, 3, 4, 5].map(i => (
                <i key={i}
                  className={`bi bi-star${i <= Math.round(book.rating) ? '-fill' : ''}`}
                  style={{ color: i <= Math.round(book.rating) ? '#f59e0b' : '#e2e8f0' }}>
                </i>
              ))}
              <span style={{ color: 'var(--clr-muted)', fontSize: '0.9rem' }}>
                {book.rating} ({book.reviews?.toLocaleString()} reseñas)
              </span>
            </div>

            {/* Price */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span style={{ fontSize: '2rem', fontWeight: 700 }}>
                ${book.price?.toLocaleString('es-CO')}
              </span>
              {book.originalPrice && (
                <span className="text-decoration-line-through" style={{ color: 'var(--clr-muted)', fontSize: '1.1rem' }}>
                  ${book.originalPrice?.toLocaleString('es-CO')}
                </span>
              )}
              {disc && (
                <span className="badge" style={{ background: '#c0392b', color: 'white' }}>-{disc}%</span>
              )}
            </div>

            <p style={{ color: 'var(--clr-muted)', lineHeight: 1.75, marginBottom: 28 }}>
              {book.description}
            </p>

            {/* Metadata */}
            <div className="row g-2 mb-4">
              {[
                ['Páginas', book.pages],
                ['Idioma', book.language],
                ['Editorial', book.publisher],
                ['Año', book.publishedYear],
                ['Stock', book.stock > 0 ? `${book.stock} disponibles` : 'Agotado'],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="col-6 col-sm-4">
                  <div className="p-2 rounded-2 text-center"
                    style={{ background: 'white', border: '1px solid var(--clr-border)' }}>
                    <div style={{ color: 'var(--clr-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                      {k}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{v}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => addToCart(book)}
              disabled={book.stock === 0}
              className="btn px-5 py-2"
              style={{ background: book.stock === 0 ? 'var(--clr-muted)' : 'var(--clr-accent)', color: 'white', borderRadius: 8, fontSize: '1rem', fontWeight: 600, border: 'none' }}>
              <i className="bi bi-bag-plus me-2"></i>
              {book.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
            </button>

            {/* Tags */}
            {book.tags?.length > 0 && (
              <div className="mt-4 d-flex flex-wrap gap-2">
                {book.tags.map(t => (
                  <span key={t} className="chip" style={{ cursor: 'default', fontSize: '0.75rem' }}>
                    #{t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
