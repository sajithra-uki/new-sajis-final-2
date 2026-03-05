import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api }    from '../utils/api';

const NAV = [
  { key: 'stats',    icon: '📊', label: 'Dashboard' },
  { key: 'orders',   icon: '📦', label: 'Orders' },
  { key: 'products', icon: '🛍️', label: 'Products' },
  { key: 'users',    icon: '👥', label: 'Users' },
  { key: 'add',      icon: '➕', label: 'Add Product' },
];

const EMPTY_PRODUCT = {
  name: '', description: '', price: '', category: 'vegetables',
  calories: '', protein: '', image: '', badge: '', inStock: true,
};

export default function AdminPanel() {
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [tab, setTab]         = useState('stats');
  const [stats, setStats]     = useState(null);
  const [orders, setOrders]   = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState(EMPTY_PRODUCT);
  const [saving, setSaving]   = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [editId, setEditId]   = useState(null);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'admin') { navigate('/'); return; }
    Promise.all([api.adminStats(), api.allOrders(), api.getProducts(), api.allUsers()])
      .then(([s, o, p, u]) => { setStats(s); setOrders(o); setProducts(p); setUsers(u); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const updateOrderStatus = async (id, status) => {
    try {
      await api.updateOrderStatus(id, status);
      setOrders(p => p.map(o => o._id === id ? { ...o, status } : o));
    } catch (e) { alert(e.message); }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.deleteProduct(id);
      setProducts(p => p.filter(x => x._id !== id));
    } catch (e) { alert(e.message); }
  };

  const setField = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setNewProduct(p => ({ ...p, [k]: v }));
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSaving(true); setSaveMsg('');
    try {
      const data = { ...newProduct, price: +newProduct.price, calories: +newProduct.calories, protein: +newProduct.protein };
      if (editId) {
        const updated = await api.updateProduct(editId, data);
        setProducts(p => p.map(x => x._id === editId ? updated : x));
        setSaveMsg('Product updated!');
        setEditId(null);
      } else {
        const created = await api.createProduct(data);
        setProducts(p => [created, ...p]);
        setSaveMsg('Product added!');
      }
      setNewProduct(EMPTY_PRODUCT);
      setTab('products');
    } catch (err) {
      setSaveMsg('Error: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (p) => {
    setNewProduct({ ...p, price: String(p.price), calories: String(p.calories || ''), protein: String(p.protein || '') });
    setEditId(p._id);
    setTab('add');
  };

  if (loading) return (
    <div className="admin-layout">
      <div className="admin-main"><p className="loading">Loading admin panel...</p></div>
    </div>
  );

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">⚙️ Admin Panel</div>
        {NAV.map(n => (
          <div key={n.key} className={`admin-nav-item ${tab === n.key ? 'active' : ''}`}
            onClick={() => { setTab(n.key); if (n.key === 'add') { setEditId(null); setNewProduct(EMPTY_PRODUCT); } }}>
            <span>{n.icon}</span><span>{n.label}</span>
          </div>
        ))}
        <div className="admin-nav-item" style={{ marginTop: 'auto', cursor: 'pointer' }}
          onClick={() => navigate('/')}>
          <span>🏠</span><span>Back to Site</span>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">

        {/* ── STATS ─────────────────────────────── */}
        {tab === 'stats' && stats && (
          <>
            <h1 className="page-title">Dashboard Overview</h1>
            <div className="stats-grid">
              {[
                { icon: '👥', label: 'Total Users',    value: stats.totalUsers    },
                { icon: '🛍️', label: 'Total Products', value: stats.totalProducts },
                { icon: '📦', label: 'Total Orders',   value: stats.totalOrders   },
                { icon: '💰', label: 'Total Sales',    value: stats.totalSales    },
              ].map(({ icon, label, value }) => (
                <div key={label} className="card stat-card">
                  <div className="stat-icon">{icon}</div>
                  <div className="stat-label">{label}</div>
                  <div className="stat-value">{value}</div>
                </div>
              ))}
            </div>

            {stats.categoryDistribution?.length > 0 && (
              <div className="card card-pad">
                <h3 style={{ fontWeight: 700, marginBottom: '1.2rem' }}>Products by Category</h3>
                {stats.categoryDistribution.map(({ name, value }) => (
                  <div key={name} style={{ marginBottom: '.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.86rem', marginBottom: '.25rem' }}>
                      <span style={{ fontWeight: 600 }}>{name}</span>
                      <span style={{ color: 'var(--gray-500)' }}>{value} products</span>
                    </div>
                    <div style={{ background: 'var(--gray-100)', borderRadius: 20, height: 8 }}>
                      <div style={{
                        background: 'var(--green-mid)', borderRadius: 20, height: 8,
                        width: `${Math.min((value / (stats.totalProducts || 1)) * 100, 100)}%`,
                        transition: 'width .4s',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="card card-pad" style={{ marginTop: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '.8rem' }}>Recent Orders</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
                  <tbody>
                    {orders.slice(0, 5).map(o => (
                      <tr key={o._id}>
                        <td style={{ fontFamily: 'monospace' }}>#{o._id.slice(-8).toUpperCase()}</td>
                        <td>{o.user?.name || '—'}</td>
                        <td style={{ fontWeight: 700, color: 'var(--green)' }}>${o.totalAmount?.toFixed(2)}</td>
                        <td><span className={`status-badge status-${o.status}`}>{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ── ORDERS ────────────────────────────── */}
        {tab === 'orders' && (
          <>
            <h1 className="page-title">All Orders ({orders.length})</h1>
            <div className="card table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th><th>Customer</th><th>Items</th>
                    <th>Amount</th><th>Date</th><th>Status</th><th>Update</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o._id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '.8rem' }}>#{o._id.slice(-8).toUpperCase()}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{o.user?.name || '—'}</div>
                        <div style={{ fontSize: '.75rem', color: 'var(--gray-500)' }}>{o.user?.email}</div>
                      </td>
                      <td style={{ fontSize: '.82rem' }}>{o.products?.length} item(s)</td>
                      <td style={{ fontWeight: 700, color: 'var(--green)' }}>${o.totalAmount?.toFixed(2)}</td>
                      <td style={{ fontSize: '.8rem' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td><span className={`status-badge status-${o.status}`}>{o.status}</span></td>
                      <td>
                        <select value={o.status}
                          onChange={e => updateOrderStatus(o._id, e.target.value)}
                          style={{ padding: '.3rem .6rem', borderRadius: 6, border: '1px solid var(--gray-300)', fontSize: '.8rem' }}>
                          {['pending','processing','shipped','delivered','cancelled'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── PRODUCTS ──────────────────────────── */}
        {tab === 'products' && (
          <>
            <div className="section-header">
              <h1 className="page-title" style={{ marginBottom: 0 }}>Products ({products.length})</h1>
              <button className="btn btn-primary btn-sm" onClick={() => { setTab('add'); setEditId(null); setNewProduct(EMPTY_PRODUCT); }}>
                + Add Product
              </button>
            </div>
            <div className="card table-wrap">
              <table>
                <thead>
                  <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Calories</th><th>Stock</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id}>
                      <td><img src={p.image} alt={p.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8 }} /></td>
                      <td style={{ fontWeight: 600 }}>{p.name}</td>
                      <td>{p.category}</td>
                      <td style={{ fontWeight: 700, color: 'var(--green)' }}>${p.price?.toFixed(2)}</td>
                      <td>{p.calories || '—'}</td>
                      <td>
                        <span style={{ color: p.inStock ? 'var(--green)' : 'var(--red)', fontWeight: 700 }}>
                          {p.inStock ? '✓ Yes' : '✗ No'}
                        </span>
                      </td>
                      <td style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => startEdit(p)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── USERS ─────────────────────────────── */}
        {tab === 'users' && (
          <>
            <h1 className="page-title">All Users ({users.length})</h1>
            <div className="card table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td style={{ fontWeight: 600 }}>{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <span style={{
                          padding: '.2rem .65rem', borderRadius: 20, fontSize: '.76rem', fontWeight: 700,
                          background: u.role === 'admin' ? 'var(--red-pale)' : 'var(--green-pale)',
                          color: u.role === 'admin' ? 'var(--red)' : 'var(--green)',
                        }}>{u.role}</span>
                      </td>
                      <td style={{ fontSize: '.82rem', color: 'var(--gray-500)' }}>
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── ADD / EDIT PRODUCT ─────────────────── */}
        {tab === 'add' && (
          <>
            <h1 className="page-title">{editId ? 'Edit Product' : 'Add New Product'}</h1>
            {saveMsg && (
              <div className={`alert ${saveMsg.startsWith('Error') ? 'alert-error' : 'alert-success'}`}>
                {saveMsg}
              </div>
            )}
            <div className="card card-pad" style={{ maxWidth: 680 }}>
              <form onSubmit={handleSaveProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.2rem' }}>
                  {[
                    { key: 'name',        label: 'Product Name',    type: 'text',   full: true },
                    { key: 'description', label: 'Description',     type: 'textarea', full: true },
                    { key: 'price',       label: 'Price ($)',        type: 'number' },
                    { key: 'calories',    label: 'Calories',         type: 'number' },
                    { key: 'protein',     label: 'Protein (g)',      type: 'number' },
                    { key: 'badge',       label: 'Badge (optional)', type: 'text' },
                    { key: 'image',       label: 'Image URL',        type: 'url',    full: true },
                  ].map(({ key, label, type, full }) => (
                    <div key={key} className="form-group" style={{ gridColumn: full ? '1 / -1' : 'auto' }}>
                      <label className="form-label">{label}</label>
                      {type === 'textarea'
                        ? <textarea className="form-control" rows={3} value={newProduct[key]} onChange={setField(key)} required />
                        : <input className="form-control" type={type} value={newProduct[key]} onChange={setField(key)} required={key !== 'badge'} step="0.01" />
                      }
                    </div>
                  ))}

                  {/* Category */}
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-control" value={newProduct.category} onChange={setField('category')}>
                      {['vegetables','fruits','proteins','dairy','breakfast','grains','eggs','citrus','snacks'].map(c => (
                        <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                      ))}
                    </select>
                  </div>

                  {/* In Stock */}
                  <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', paddingTop: '1.8rem' }}>
                    <input type="checkbox" id="inStock" checked={newProduct.inStock} onChange={setField('inStock')}
                      style={{ width: 18, height: 18, accentColor: 'var(--green)' }} />
                    <label htmlFor="inStock" className="form-label" style={{ marginBottom: 0 }}>In Stock</label>
                  </div>
                </div>

                {/* Preview */}
                {newProduct.image && (
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="form-label">Image Preview</label>
                    <img src={newProduct.image} alt="preview"
                      style={{ height: 120, borderRadius: 8, objectFit: 'cover', border: '1px solid var(--gray-300)' }}
                      onError={e => e.target.style.display = 'none'} />
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : editId ? 'Update Product' : 'Add Product'}
                  </button>
                  {editId && (
                    <button type="button" className="btn btn-secondary"
                      onClick={() => { setEditId(null); setNewProduct(EMPTY_PRODUCT); setTab('products'); }}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
