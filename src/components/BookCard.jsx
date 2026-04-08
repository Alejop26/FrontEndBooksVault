import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function BookCard({ book }) {
  const { addToCart } = useCart();
  const disc = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : null;

  return (
    <div className="col-6 col-md-4 col-xl-3 mb-4">
      <div className="book-card h-100 d-flex flex-column shadow-sm">

        {/* Cover */}
        <Link
          to={`/book/${book._id}`}
          className="text-decoration-none position-relative"
          style={{ paddingTop: '148%', display: 'block', overflow: 'hidden', background: '#f1ede6' }}>
          <img
            src={book.cover}
            alt={book.title}
            onError={e => {
              e.target.src = `https://via.placeholder.com/200x300/e8e4dc/6b6b6b?text=${encodeURIComponent(book.title.slice(0, 10))}`;
            }}
            className="position-absolute top-0 w-100 h-100"
            style={{ objectFit: 'cover' }}
          />
          {disc && (
            <span className="position-absolute top-0 end-0 m-2 badge"
              style={{ background: 'var(--clr-warn)', color: 'white', fontSize: '0.72rem' }}>
              -{disc}%
            </span>
          )}
          {book.newRelease && (
            <span className="position-absolute top-0 start-0 m-2 badge"
              style={{ background: 'var(--clr-accent)', color: 'white', fontSize: '0.72rem' }}>
              Nuevo
            </span>
          )}
          {book.bestseller && !book.newRelease && (
            <span className="position-absolute top-0 start-0 m-2 badge"
              style={{ background: '#c0392b', color: 'white', fontSize: '0.72rem' }}>
              Bestseller
            </span>
          )}
        </Link>

        {/* Info */}
        <div className="p-3 d-flex flex-column flex-grow-1">
          <p className="mb-1" style={{ color: 'var(--clr-accent)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            {book.category}
          </p>
          <Link to={`/book/${book._id}`} className="text-decoration-none">
            <h6 className="fw-semibold mb-1 lh-sm" style={{ fontSize: '0.88rem', color: 'var(--clr-text)' }}>
              {book.title}
            </h6>
          </Link>
          <p style={{ color: 'var(--clr-muted)', fontSize: '0.78rem', marginBottom: 6 }}>
            {book.author}
          </p>

          {/* Stars */}
          <div className="d-flex align-items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map(i => (
              <i key={i}
                className={`bi bi-star${i <= Math.round(book.rating) ? '-fill' : ''}`}
                style={{ color: i <= Math.round(book.rating) ? '#f59e0b' : '#e2e8f0', fontSize: '0.65rem' }}>
              </i>
            ))}
            <span style={{ color: 'var(--clr-muted)', fontSize: '0.7rem' }}>
              ({book.reviews?.toLocaleString()})
            </span>
          </div>

          <div className="mt-auto d-flex align-items-center justify-content-between gap-2">
            <div>
              <span className="fw-bold" style={{ color: 'var(--clr-text)', fontSize: '1rem' }}>
                ${book.price?.toLocaleString('es-CO')}
              </span>
              {book.originalPrice && (
                <span className="ms-1 text-decoration-line-through"
                  style={{ color: 'var(--clr-muted)', fontSize: '0.78rem' }}>
                  ${book.originalPrice?.toLocaleString('es-CO')}
                </span>
              )}
            </div>
            <button
              onClick={() => addToCart(book)}
              className="btn btn-sm"
              style={{ background: 'var(--clr-accent)', color: 'white', border: 'none', padding: '5px 10px', fontSize: '0.78rem', flexShrink: 0, borderRadius: 8 }}>
              <i className="bi bi-bag-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
