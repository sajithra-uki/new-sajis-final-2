import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api }    from '../utils/api';

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab]         = useState('orders');
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [saving, setSaving]   = useState(false);
  const [saved, setSaved]     = useState(false);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    setProfile({ name: user.name || '', email: user.email || '' });
    api.myOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      await api.updateProfile(profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const totalSpent = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);

  return (
    <div className="page">
      <h1 className="page-title">My Dashboard</h1>

      <div className="dashboard-grid">
        {/* Sidebar profile card */}
        <div>
          <div className="card profile-card mb-2">
            <div className="profile-avatar">👤</div>
            <div className="profile-name">{user?.name}</div>
            <div className="profile-email">{user?.email}</div>
            <span className="profile-role">{user?.role}</span>
            <hr className="divider" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.8rem', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--green)' }}>{orders.length}</div>
                <div style={{ fontSize: '.76rem', color: 'var(--gray-500)' }}>Orders</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent)' }}>${totalSpent.toFixed(0)}</div>
                <div style={{ fontSize: '.76rem', color: 'var(--gray-500)' }}>Spent</div>
              </div>
            </div>
          </div>

          <div className="card card-pad">
            {[
              { key: 'orders',  label: '📦 My Orders' },
              { key: 'profile', label: '✏️  Edit Profile' },
            ].map(({ key, label }) => (
              <button key={key} onClick={() => setTab(key)}
                className="btn btn-sm"
                style={{
                  width: '100%', marginBottom: '.5rem', justifyContent: 'flex-start',
                  background: tab === key ? 'var(--green-pale)' : 'transparent',
                  color: tab === key ? 'var(--green)' : 'var(--gray-700)',
                  fontWeight: tab === key ? 700 : 500,
                }}>
                {label}
              </button>
            ))}
            <hr className="divider" />
            <button className="btn btn-danger btn-sm" style={{ width: '100%' }}
              onClick={() => { logout(); navigate('/'); }}>
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Main content */}
        <div>
          {/* ORDERS TAB */}
          {tab === 'orders' && (
            <div>
              <h2 className="section-title mb-2">My Orders</h2>
              {loading ? (
                <p className="loading">Loading orders...</p>
              ) : orders.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <h3>No orders yet</h3>
                  <p>Start shopping and your orders will appear here.</p>
                  <button className="btn btn-primary" onClick={() => navigate('/products')}>
                    Shop Now
                  </button>
                </div>
              ) : (
                orders.map(order => (
                  <div key={order._id} className="card order-card">
                    <div className="order-header">
                      <div>
                        <div className="order-id">Order #{order._id.slice(-10).toUpperCase()}</div>
                        <div className="order-date">
                          {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                      </div>
                      <span className={`status-badge status-${order.status}`}>
                        {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                      </span>
                    </div>

                    <div style={{ fontSize: '.85rem', color: 'var(--gray-500)', marginBottom: '.7rem' }}>
                      {order.products?.map((item, i) => (
                        <span key={i}>
                          {item.product?.name || 'Product'} × {item.quantity}
                          {i < order.products.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '.82rem', color: 'var(--gray-500)' }}>
                        📍 {order.shippingAddress?.city}, {order.shippingAddress?.state}
                        &nbsp;•&nbsp; 💳 {order.paymentMethod}
                      </span>
                      <span style={{ fontWeight: 800, color: 'var(--green)' }}>
                        ${order.totalAmount?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* PROFILE TAB */}
          {tab === 'profile' && (
            <div className="card card-pad">
              <h2 className="section-title mb-2">Edit Profile</h2>
              {error  && <div className="alert alert-error">{error}</div>}
              {saved  && <div className="alert alert-success">Profile saved!</div>}
              <form onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" value={profile.name}
                    onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-control" type="email" value={profile.email}
                    onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Member Since</label>
                  <input className="form-control" value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'} disabled />
                </div>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
