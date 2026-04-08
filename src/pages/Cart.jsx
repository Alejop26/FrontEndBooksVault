import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { user } = useAuth();

  if (cart.length === 0) return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ fontSize: '4rem' }}>🛍️</span>
      <h3 style={{ marginTop: 16 }}>Tu carrito está vacío</h3>
      <p style={{ color: 'var(--clr-muted)' }}>Agrega algunos libros para comenzar</p>
      <Link to="/catalog"
        className="btn mt-2 px-4"
        style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600 }}>
        Explorar catálogo
      </Link>
    </div>
  );

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh' }} className="page-enter">
      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 style={{ marginBottom: 0, fontSize: '2rem' }}>
            Tu carrito{' '}
            <span style={{ color: 'var(--clr-muted)', fontSize: '1.2rem', fontWeight: 400 }}>
              ({cart.length})
            </span>
          </h1>
          <button
            onClick={clearCart}
            style={{ background: 'none', border: 'none', color: 'var(--clr-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>
            <i className="bi bi-trash me-1"></i>Vaciar
          </button>
        </div>

        {/* Guest notice */}
        {!user && (
          <div className="alert mb-4 d-flex align-items-center gap-3"
            style={{ background: 'var(--clr-accent-light)', border: '1px solid #b7e3d4', borderRadius: 10 }}>
            <i className="bi bi-info-circle-fill" style={{ color: 'var(--clr-accent)', fontSize: '1.2rem' }}></i>
            <span style={{ fontSize: '0.92rem' }}>
              Estás navegando como invitado.{' '}
              <Link to="/login" style={{ color: 'var(--clr-accent)', fontWeight: 600 }}>
                Inicia sesión
              </Link>{' '}
              para guardar tu carrito permanentemente.
            </span>
          </div>
        )}

        <div className="row g-4">

          {/* Items */}
          <div className="col-lg-8">
            {cart.map(item => {
              const p = item.product;
              if (!p) return null;
              const id = p._id || p;
              const price = p.price || 0;
              return (
                <div key={id} className="d-flex gap-3 p-3 mb-3 rounded-3"
                  style={{ background: 'white', border: '1px solid var(--clr-border)' }}>
                  <img
                    src={p.cover || ''}
                    alt={p.title}
                    style={{ width: 72, height: 104, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                    onError={e => e.target.style.display = 'none'}
                  />
                  <div className="flex-grow-1 d-flex flex-column justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1" style={{ fontSize: '0.95rem' }}>{p.title}</h6>
                      <p style={{ color: 'var(--clr-muted)', fontSize: '0.82rem', marginBottom: 8 }}>{p.author}</p>
                    </div>
                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                      {/* Qty control */}
                      <div className="d-flex align-items-center gap-2">
                        <button
                          onClick={() => updateQty(id, item.quantity - 1)}
                          style={{ width: 28, height: 28, border: '1.5px solid var(--clr-border)', borderRadius: 6, background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                          −
                        </button>
                        <span style={{ width: 24, textAlign: 'center', fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(id, item.quantity + 1)}
                          style={{ width: 28, height: 28, border: '1.5px solid var(--clr-border)', borderRadius: 6, background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                          +
                        </button>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <span className="fw-bold">
                          ${(price * item.quantity).toLocaleString('es-CO')}
                        </span>
                        <button
                          onClick={() => removeFromCart(id)}
                          style={{ background: 'none', border: 'none', color: 'var(--clr-muted)', cursor: 'pointer', padding: 0 }}>
                          <i className="bi bi-x-lg" style={{ fontSize: '0.85rem' }}></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order summary */}
          <div className="col-lg-4">
            <div className="p-4 rounded-3 sticky-top"
              style={{ background: 'white', border: '1px solid var(--clr-border)', top: 80 }}>
              <h5 className="fw-semibold mb-4">Resumen del pedido</h5>

              {cart.map(item => {
                const p = item.product;
                if (!p) return null;
                return (
                  <div key={p._id || p} className="d-flex justify-content-between mb-2"
                    style={{ fontSize: '0.88rem' }}>
                    <span style={{ color: 'var(--clr-muted)', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.title} ×{item.quantity}
                    </span>
                    <span>${((p.price || 0) * item.quantity).toLocaleString('es-CO')}</span>
                  </div>
                );
              })}

              <hr style={{ borderColor: 'var(--clr-border)', margin: '16px 0' }} />
              <div className="d-flex justify-content-between mb-1">
                <span style={{ color: 'var(--clr-muted)', fontSize: '0.9rem' }}>Envío</span>
                <span style={{ color: 'var(--clr-accent)', fontSize: '0.9rem', fontWeight: 600 }}>Gratis</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total</span>
                <span className="fw-bold" style={{ fontSize: '1.2rem' }}>
                  ${cartTotal.toLocaleString('es-CO')}
                </span>
              </div>

              <button
                className="btn w-100 py-2"
                style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600, border: 'none' }}
                onClick={() => toast.success('¡Compra exitosa! (Simulación) 🎉')}>
                Finalizar compra
              </button>

              {!user && (
                <p className="text-center mt-2 mb-0"
                  style={{ fontSize: '0.78rem', color: 'var(--clr-muted)' }}>
                  <Link to="/login" style={{ color: 'var(--clr-accent)' }}>Inicia sesión</Link>{' '}
                  para guardar tu carrito
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
