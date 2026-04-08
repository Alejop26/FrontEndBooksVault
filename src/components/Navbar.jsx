import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (p) => pathname === p;

  return (
    <nav className="bv-nav sticky-top" style={{ zIndex: 100 }}>
      <div className="container d-flex align-items-center justify-content-between" style={{ gap: 16 }}>

        {/* Logo */}
        <Link to="/" className="text-decoration-none d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.3rem' }}>📚</span>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.25rem', color: 'var(--clr-text)' }}>
            Book<span style={{ color: 'var(--clr-accent)' }}>Vault</span>
          </span>
        </Link>

        {/* Nav links — desktop */}
        <div className="d-none d-md-flex align-items-center gap-4">
          {[['/', 'Inicio'], ['/catalog', 'Catálogo']].map(([p, l]) => (
            <Link key={p} to={p} className="text-decoration-none"
              style={{
                color: isActive(p) ? 'var(--clr-accent)' : 'var(--clr-muted)',
                fontWeight: isActive(p) ? 600 : 400,
                fontSize: '0.95rem',
                borderBottom: isActive(p) ? '2px solid var(--clr-accent)' : '2px solid transparent',
                paddingBottom: 2,
              }}>
              {l}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="d-flex align-items-center gap-2">
          {/* Cart */}
          <Link to="/cart"
            className="position-relative btn-accent-outline d-flex align-items-center gap-1"
            style={{ padding: '6px 12px', borderRadius: 8, textDecoration: 'none', fontSize: '0.87rem', border: '1.5px solid var(--clr-accent)', color: 'var(--clr-accent)' }}>
            <i className="bi bi-bag"></i>
            {cartCount > 0 && (
              <span className="position-absolute"
                style={{
                  top: -6, right: -6,
                  width: 18, height: 18,
                  background: 'var(--clr-accent)', color: 'white',
                  borderRadius: '50%', fontSize: '0.65rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700,
                }}>
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
            <span className="d-none d-sm-inline">Carrito</span>
          </Link>

          {user ? (
            <div className="dropdown">
              <button
                className="btn btn-sm d-flex align-items-center gap-2 dropdown-toggle"
                style={{ border: '1.5px solid var(--clr-border)', borderRadius: 8, background: 'white', fontWeight: 500, fontSize: '0.9rem' }}
                data-bs-toggle="dropdown">
                <span style={{
                  width: 26, height: 26, background: 'var(--clr-accent)', color: 'white',
                  borderRadius: '50%', display: 'inline-flex', alignItems: 'center',
                  justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem',
                }}>
                  {user.name[0].toUpperCase()}
                </span>
                <span className="d-none d-sm-inline">{user.name.split(' ')[0]}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow-sm"
                style={{ borderRadius: 10, border: '1px solid var(--clr-border)', marginTop: 8 }}>
                <li>
                  <Link className="dropdown-item" to="/profile">
                    <i className="bi bi-person me-2 text-muted"></i>Mi perfil
                  </Link>
                </li>
                {user.role === 'admin' && (
                  <li>
                    <Link className="dropdown-item" to="/admin">
                      <i className="bi bi-shield-check me-2 text-muted"></i>Panel Admin
                    </Link>
                  </li>
                )}
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item text-danger"
                    onClick={() => { logout(); navigate('/'); }}>
                    <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login"
                className="btn btn-sm"
                style={{ border: '1.5px solid var(--clr-border)', borderRadius: 8, padding: '6px 14px', fontSize: '0.87rem' }}>
                Entrar
              </Link>
              <Link to="/register"
                className="btn btn-sm"
                style={{ background: 'var(--clr-accent)', color: 'white', border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: '0.87rem', fontWeight: 600 }}>
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
