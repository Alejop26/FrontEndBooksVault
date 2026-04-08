import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = form.password.length >= 8
    && /[A-Z]/.test(form.password)
    && /\d/.test(form.password);

  const handle = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error('Las contraseñas no coinciden');
      return;
    }
    if (!strength) {
      toast.error('La contraseña no es suficientemente segura');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('¡Cuenta creada! Bienvenido/a 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  const f = (k) => ({
    value: form[k],
    onChange: e => setForm({ ...form, [k]: e.target.value }),
  });

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh', display: 'flex', alignItems: 'center' }} className="page-enter">
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-sm-10 col-md-7 col-lg-5">
            <div style={{ background: 'white', borderRadius: 16, padding: '40px', border: '1px solid var(--clr-border)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>

              <div className="text-center mb-4">
                <span style={{ fontSize: '1.6rem', fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
                  Book<span style={{ color: 'var(--clr-accent)' }}>Vault</span>
                </span>
                <p style={{ color: 'var(--clr-muted)', marginTop: 8, marginBottom: 0, fontSize: '0.95rem' }}>
                  Crea tu cuenta gratis
                </p>
              </div>

              <form onSubmit={handle}>
                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Nombre completo</label>
                  <input type="text" className="bv-input" placeholder="Tu nombre" {...f('name')} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Email</label>
                  <input type="email" className="bv-input" placeholder="tu@email.com" {...f('email')} required />
                </div>

                <div className="mb-2">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Contraseña</label>
                  <div className="position-relative">
                    <input
                      type={show ? 'text' : 'password'}
                      className="bv-input"
                      placeholder="Mín. 8 chars, mayúscula y número"
                      {...f('password')}
                      required
                      style={{ paddingRight: 44 }}
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--clr-muted)', cursor: 'pointer' }}>
                      <i className={`bi bi-eye${show ? '-slash' : ''}`}></i>
                    </button>
                  </div>
                </div>

                {/* Strength bar */}
                {form.password && (
                  <div className="mb-3">
                    <div style={{ height: 4, background: 'var(--clr-border)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: strength ? '100%' : '35%',
                        background: strength ? '#22c55e' : '#ef4444',
                        transition: 'all .3s',
                        borderRadius: 2,
                      }}></div>
                    </div>
                    <small style={{ color: strength ? '#22c55e' : '#ef4444', fontSize: '0.78rem' }}>
                      {strength ? '✓ Contraseña segura' : 'Agrega mayúscula y número'}
                    </small>
                  </div>
                )}

                <div className="mb-4">
                  <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Confirmar contraseña</label>
                  <input type="password" className="bv-input" placeholder="Repite tu contraseña" {...f('confirm')} required />
                </div>

                <button
                  type="submit"
                  className="btn w-100 py-2"
                  disabled={loading}
                  style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600 }}>
                  {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                  Crear cuenta
                </button>
              </form>

              <div className="text-center mt-3">
                <Link to="/catalog" style={{ color: 'var(--clr-muted)', fontSize: '0.87rem' }}>
                  Continuar como invitado →
                </Link>
              </div>

              <hr style={{ margin: '20px 0', borderColor: 'var(--clr-border)' }} />
              <p className="text-center mb-0" style={{ fontSize: '0.9rem', color: 'var(--clr-muted)' }}>
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" style={{ color: 'var(--clr-accent)', fontWeight: 600 }}>
                  Iniciar sesión
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
