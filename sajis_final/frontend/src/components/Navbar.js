import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// ── Put your logo file in src/assets/logo.png
// ── If you don't have a logo yet, the text logo shows automatically
let logo = null;
try { logo = require('../assets/loogoo.png'); } catch (e) { logo = null; }

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count }        = useCart();
  const { pathname }     = useLocation();
  const navigate         = useNavigate();

  const active = (p) => pathname === p ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          {logo
            ? <img src={logo} alt="SAJIS Logo" />
            : <span className="navbar-logo-text">SAJ<span>IS</span></span>
          }
        </Link>

        {/* Nav links */}
        <div className="navbar-links">
          <Link to="/"          className={active('/')}>Home</Link>
          <Link to="/products"  className={active('/products')}>Shop</Link>
          <Link to="/bodycare"  className={active('/bodycare')}>Body Care</Link>
          {user && <Link to="/dashboard" className={active('/dashboard')}>Dashboard</Link>}
          {user?.role === 'admin' && <Link to="/admin" className={active('/admin')}>Admin</Link>}
        </div>

        {/* Right actions */}
        <div className="navbar-actions">
          {user ? (
            <>
              <span style={{ fontSize: '.84rem', color: 'var(--gray-500)', fontWeight: 500 }}>
                Hi, {user.name?.split(' ')[0]}
              </span>
              <button className="btn btn-secondary btn-sm" onClick={() => { logout(); navigate('/'); }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login"><button className="btn btn-outline btn-sm">Login</button></Link>
              <Link to="/register"><button className="btn btn-primary btn-sm">Register</button></Link>
            </>
          )}
          <div className="cart-wrap">
            <Link to="/cart">
              <button className="btn btn-accent btn-sm">🛒 Cart</button>
            </Link>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </div>
        </div>
      </div>
    </nav>
  );
}



