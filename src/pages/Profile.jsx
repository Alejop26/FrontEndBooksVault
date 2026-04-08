import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '' });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('info');

  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put('/users/profile', form);
      updateUser(data);
      toast.success('Perfil actualizado');
    } catch {
      toast.error('Error al actualizar');
    } finally {
      setLoading(false);
    }
  };

  const tabStyle = (t) => ({
    padding: '10px 20px',
    border: 'none',
    background: 'none',
    fontWeight: tab === t ? 600 : 400,
    color: tab === t ? 'var(--clr-accent)' : 'var(--clr-muted)',
    borderBottom: tab === t ? '2px solid var(--clr-accent)' : '2px solid transparent',
    cursor: 'pointer',
    transition: 'all .15s',
    fontSize: '0.95rem',
  });

  return (
    <div style={{ background: 'var(--clr-bg)', minHeight: '100vh' }} className="page-enter">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">

            {/* Header card */}
            <div className="p-4 rounded-3 mb-4 text-center"
              style={{ background: 'white', border: '1px solid var(--clr-border)' }}>
              <div style={{
                width: 72, height: 72, background: 'var(--clr-accent)', color: 'white',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem', fontWeight: 700, margin: '0 auto 12px',
              }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <h3 style={{ marginBottom: 4 }}>{user?.name}</h3>
              <p style={{ color: 'var(--clr-muted)', marginBottom: 6, fontSize: '0.9rem' }}>
                {user?.email}
              </p>
              <span className="chip active" style={{ cursor: 'default', fontSize: '0.75rem' }}>
                {user?.role === 'admin' ? '⭐ Administrador' : '👤 Usuario'}
              </span>
            </div>

            {/* Tabs */}
            <div style={{ background: 'white', border: '1px solid var(--clr-border)', borderRadius: 12, overflow: 'hidden' }}>
              <div className="d-flex" style={{ borderBottom: '1px solid var(--clr-border)' }}>
                <button style={tabStyle('info')} onClick={() => setTab('info')}>Información</button>
                <button style={tabStyle('security')} onClick={() => setTab('security')}>Seguridad</button>
              </div>

              <div className="p-4">
                {tab === 'info' && (
                  <form onSubmit={saveProfile}>
                    <div className="mb-3">
                      <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>
                        Nombre completo
                      </label>
                      <input
                        className="bv-input"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>Email</label>
                      <input
                        className="bv-input"
                        value={user?.email}
                        disabled
                        style={{ opacity: 0.6, cursor: 'not-allowed' }}
                      />
                      <small style={{ color: 'var(--clr-muted)', fontSize: '0.78rem' }}>
                        El email no se puede cambiar
                      </small>
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-medium" style={{ fontSize: '0.9rem' }}>
                        Bio <span style={{ color: 'var(--clr-muted)', fontWeight: 400 }}>(opcional)</span>
                      </label>
                      <textarea
                        className="bv-input"
                        rows={3}
                        maxLength={200}
                        placeholder="Cuéntanos algo sobre ti…"
                        value={form.bio}
                        onChange={e => setForm({ ...form, bio: e.target.value })}
                        style={{ resize: 'vertical' }}
                      />
                      <small style={{ color: 'var(--clr-muted)', fontSize: '0.78rem' }}>
                        {form.bio.length}/200
                      </small>
                    </div>
                    <button
                      type="submit"
                      className="btn px-4 py-2"
                      disabled={loading}
                      style={{ background: 'var(--clr-accent)', color: 'white', borderRadius: 8, fontWeight: 600, border: 'none' }}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                      Guardar cambios
                    </button>
                  </form>
                )}

                {tab === 'security' && (
                  <div>
                    <p style={{ color: 'var(--clr-muted)', fontSize: '0.9rem', marginBottom: 20, lineHeight: 1.6 }}>
                      Para cambiar tu contraseña implementa el endpoint{' '}
                      <code style={{ background: '#f1f5f9', padding: '2px 6px', borderRadius: 4 }}>
                        PUT /api/users/password
                      </code>{' '}
                      en el backend con verificación de la contraseña actual.
                    </p>
                    <div className="p-3 rounded-2"
                      style={{ background: 'var(--clr-accent-light)', border: '1px solid #b7e3d4' }}>
                      <small style={{ color: 'var(--clr-accent)', fontWeight: 500 }}>
                        ✓ Tu contraseña está protegida con bcrypt (salt 12 rounds)
                      </small>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
