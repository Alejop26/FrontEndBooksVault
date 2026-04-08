import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('¡Bienvenido!');
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh', display: 'flex', alignItems: 'center' }} className="page-enter">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-sm-10 col-md-7 col-lg-5">
            <div style={{ background: 'white', borderRadius: 16, padding: '40px', border: '1px solid var(--clr-border)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>

              <div className="text-center mb-4">
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <span style={{ fontSize: '1.6rem', fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
                    Book<span style={{ color: 'var(--clr-accent)' }}>Vault</span>
                  </span>
                </Link>
                <p style={{ color: 'var(--clr-muted)', marginTop: 8, marginBottom: 0, fontSize: '0.95rem' }}>
                  Inicia sesión en tu cuenta
                </p>
              </div>

              <form onSubmit={handle}>
                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Email</label>
                  <input
                    type="email"
                    className="bv-input"
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-4 position-relative">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Contraseña</label>
                  <input
                    type={show ? 'text' : 'password'}
                    className="bv-input"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    style={{ position: 'absolute', right: 12, top: 36, background: 'none', border: 'none', color: 'var(--clr-muted)', cursor: 'pointer' }}>
                    <i className={`bi bi-eye${show ? '-slash' : ''}`}></i>
                  </button>
                </div>
                <button
                  type="submit"
                  className="btn w-100 py-2"
                  disabled={loading}
                  style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600 }}>
                  {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                  Iniciar sesión
                </button>
              </form>

              <div className="text-center mt-3">
                <Link to="/catalog" style={{ color: 'var(--clr-muted)', fontSize: '0.87rem' }}>
                  Continuar como invitado →
                </Link>
              </div>

              <hr style={{ margin: '20px 0', borderColor: 'var(--clr-border)' }} />
              <p className="text-center mb-0" style={{ fontSize: '0.9rem', color: 'var(--clr-muted)' }}>
                ¿No tienes cuenta?{' '}
                <Link to="/register" style={{ color: 'var(--clr-accent)', fontWeight: 600 }}>
                  Regístrate gratis
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
