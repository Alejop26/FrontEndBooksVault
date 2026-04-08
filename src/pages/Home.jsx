import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import BookCard from '../components/BookCard';

const CATEGORIES = [
  { name: 'Fiction', icon: '✍️' },
  { name: 'Fantasy', icon: '🧙' },
  { name: 'Sci-Fi', icon: '🚀' },
  { name: 'Mystery', icon: '🔍' },
  { name: 'Romance', icon: '💛' },
  { name: 'Technology', icon: '💻' },
  { name: 'Business', icon: '📈' },
  { name: 'Self-Help', icon: '🌱' },
  { name: 'History', icon: '🏛️' },
  { name: 'Classic', icon: '📜' },
  { name: 'Biography', icon: '👤' },
  { name: 'Science', icon: '🔬' },
];

function Section({ title, link, books, bg }) {
  return (
    <section className="py-5" style={{ background: bg ? 'white' : 'var(--clr-bg)' }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ fontSize: '1.5rem', marginBottom: 0 }}>{title}</h2>
          <Link to={link} style={{ color: 'var(--clr-accent)', fontSize: '0.9rem', fontWeight: 500 }}>
            Ver todos →
          </Link>
        </div>
        <div className="row">
          {books.map(b => <BookCard key={b._id} book={b} />)}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products?limit=20').then(({ data }) => {
      setFeatured(data.products.filter(b => b.featured).slice(0, 4));
      setBestsellers(data.products.filter(b => b.bestseller).slice(0, 4));
      setNewReleases(data.products.filter(b => b.newRelease).slice(0, 4));
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter" style={{ background: 'var(--clr-bg)', minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ background: 'white', borderBottom: '1px solid var(--clr-border)', padding: '80px 0 60px' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p style={{ color: 'var(--clr-accent)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>
                Tu librería digital de confianza
              </p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', lineHeight: 1.15, marginBottom: 20 }}>
                Los mejores libros,<br />
                <span style={{ color: 'var(--clr-accent)' }}>en un solo lugar.</span>
              </h1>
              <p style={{ color: 'var(--clr-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: 32, maxWidth: 460 }}>
                Explora miles de títulos en todas las categorías. Puedes navegar sin registrarte y agregar libros al carrito cuando quieras.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/catalog"
                  className="btn px-4 py-2"
                  style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600 }}>
                  Explorar catálogo
                </Link>
                <Link to="/register"
                  className="btn px-4 py-2"
                  style={{ border: '1.5px solid var(--clr-accent)', color: 'var(--clr-accent)', borderRadius: 8, fontWeight: 500 }}>
                  Crear cuenta gratis
                </Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-flex justify-content-center gap-3 align-items-end">
              {featured.slice(0, 3).map((b, idx) => (
                <Link key={b._id} to={`/book/${b._id}`} style={{ textDecoration: 'none' }}>
                  <img
                    src={b.cover}
                    alt={b.title}
                    style={{
                      width: 110,
                      height: 160,
                      objectFit: 'cover',
                      borderRadius: 8,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                      transform: idx === 1 ? 'translateY(-16px)' : 'rotate(-3deg)',
                      transition: '.2s',
                    }}
                    onMouseOver={e => { e.target.style.transform = 'scale(1.05) rotate(0deg)'; }}
                    onMouseOut={e => { e.target.style.transform = idx === 1 ? 'translateY(-16px)' : 'rotate(-3deg)'; }}
                    onError={e => e.target.style.display = 'none'}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: 'var(--clr-accent)', padding: '16px 0' }}>
        <div className="container">
          <div className="row justify-content-center text-center g-2">
            {[['16+', 'Libros'], ['12', 'Categorías'], ['4.7★', 'Valoración promedio'], ['Gratis', 'Sin registro']].map(([n, l]) => (
              <div key={l} className="col-6 col-md-3">
                <span className="fw-bold" style={{ color: 'white', fontSize: '1.1rem' }}>{n}</span>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', marginLeft: 6 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5">
        <div className="container">
          <h2 className="mb-4" style={{ fontSize: '1.5rem' }}>Explorar por categoría</h2>
          <div className="d-flex flex-wrap gap-2">
            {CATEGORIES.map(c => (
              <Link
                key={c.name}
                to={`/catalog?category=${c.name}`}
                className="chip text-decoration-none">
                {c.icon} {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {!loading && (
        <>
          {featured.length > 0 && <Section title="Destacados ✦" link="/catalog" books={featured} />}
          {bestsellers.length > 0 && <Section title="Más vendidos 🔥" link="/catalog?sort=rating" books={bestsellers} bg />}
          {newReleases.length > 0 && <Section title="Novedades ✨" link="/catalog?sort=newest" books={newReleases} />}
        </>
      )}

      {/* CTA */}
      <section className="py-5" style={{ background: 'var(--clr-accent-light)', borderTop: '1px solid var(--clr-border)' }}>
        <div className="container text-center py-3">
          <h2 className="mb-3">¿Listo para llevar tus libros contigo?</h2>
          <p style={{ color: 'var(--clr-muted)', marginBottom: 28 }}>
            Crea una cuenta gratis para guardar tu carrito, ver tu historial y recibir recomendaciones.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/register"
              className="btn px-5 py-2"
              style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600 }}>
              Crear cuenta gratis
            </Link>
            <Link to="/catalog"
              className="btn px-5 py-2"
              style={{ border: '1.5px solid var(--clr-accent)', color: 'var(--clr-accent)', borderRadius: 8 }}>
              Seguir navegando
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
