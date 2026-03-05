import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api }    from '../utils/api';

export default function Cart() {
  const { items, removeFromCart, updateQty, clearCart, total } = useCart();
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [addr, setAddr]       = useState({ street: '', city: '', state: '', zipCode: '' });
  const [payment, setPayment] = useState('card');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState('');

  if (success) return (
    <div className="page">
      <div className="empty-state">
        <div className="empty-icon">✅</div>
        <h3>Order Placed!</h3>
        <p>Thank you! Your order is being processed.</p>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>View My Orders</button>
      </div>
    </div>
  );

  if (items.length === 0) return (
    <div className="page">
      <div className="empty-state">
        <div className="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Browse our products and add something you love!</p>
        <button className="btn btn-primary" onClick={() => navigate('/products')}>Shop Now</button>
      </div>
    </div>
  );

  const handleOrder = async () => {
    if (!user) return navigate('/login');
    if (!addr.street || !addr.city || !addr.state || !addr.zipCode) {
      setError('Please fill in all address fields.'); return;
    }
    setLoading(true); setError('');
    try {
      await api.createOrder({
        products: items.map(i => ({ product: i._id, quantity: i.qty, price: i.price })),
        totalAmount: total,
        shippingAddress: addr,
        paymentMethod: payment,
      });
      clearCart();
      setSuccess(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>

        {/* Items */}
        <div className="card">
          {items.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
              </div>
              <div className="qty-ctrl">
                <button className="qty-btn" onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
                <span className="qty-val">{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item._id)}>✕</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card card-pad">
          <h3 style={{ fontWeight: 700, marginBottom: '1.2rem' }}>Order Summary</h3>
          {error && <div className="alert alert-error">{error}</div>}

          <h4 style={{ fontWeight: 600, marginBottom: '.8rem', fontSize: '.9rem' }}>Shipping Address</h4>
          {['street','city','state','zipCode'].map(f => (
            <div className="form-group" key={f} style={{ marginBottom: '.7rem' }}>
              <input className="form-control" placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                value={addr[f]} onChange={e => setAddr(p => ({ ...p, [f]: e.target.value }))} />
            </div>
          ))}

          <h4 style={{ fontWeight: 600, marginBottom: '.6rem', fontSize: '.9rem' }}>Payment</h4>
          <select className="form-control" value={payment} onChange={e => setPayment(e.target.value)} style={{ marginBottom: '1rem' }}>
            <option value="card">Credit / Debit Card</option>
            <option value="cash">Cash on Delivery</option>
            <option value="online">Online Transfer</option>
          </select>

          <hr className="divider" />
          {items.map(i => (
            <div key={i._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', marginBottom: '.3rem' }}>
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', marginTop: '.8rem', paddingTop: '.8rem', borderTop: '1px solid var(--gray-100)' }}>
            <span>Total</span>
            <span style={{ color: 'var(--green)' }}>${total.toFixed(2)}</span>
          </div>

          <button className="btn btn-primary btn-lg" onClick={handleOrder} disabled={loading}
            style={{ width: '100%', marginTop: '1.2rem' }}>
            {loading ? 'Placing Order...' : user ? 'Place Order' : 'Login to Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
}
