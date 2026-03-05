import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useCart } from '../context/CartContext';

const CATS = [
  { icon: '🥦', label: 'Vegetables', key: 'vegetables' },
  { icon: '🍎', label: 'Fruits',     key: 'fruits' },
  { icon: '🥩', label: 'Proteins',   key: 'proteins' },
  { icon: '🌾', label: 'Grains',     key: 'grains' },
  { icon: '🥚', label: 'Eggs',       key: 'eggs' },
  { icon: '🥛', label: 'Dairy',      key: 'dairy' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const { addToCart } = useCart();
  const navigate      = useNavigate();

  useEffect(() => {
    api.getProducts().then(p => setFeatured(p.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="page">
        <div className="hero">
          <div className="hero-content">
            <h1>Eat Natural.<br /><span>Live Better.</span></h1>
            <p>
              Fresh organic produce and wholesome nutrition products sourced directly
              from trusted growers — delivered to your door.
            </p>
            <div className="hero-actions">
              <Link to="/products">
                <button className="btn btn-lg" style={{ background: '#fff', color: 'var(--green)', fontWeight: 700 }}>
                  Shop Now
                </button>
              </Link>
              <Link to="/bodycare">
                <button className="btn btn-lg btn-outline" style={{ borderColor: 'rgba(255,255,255,.6)', color: '#fff' }}>
                  Body Care Tips
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="section-header">
          <h2 className="section-title">Browse by Category</h2>
          <Link to="/products"><span className="text-green" style={{ fontSize: '.88rem', fontWeight: 600 }}>View all →</span></Link>
        </div>
        <div className="category-grid">
          {CATS.map(c => (
            <div key={c.key} className="card cat-card" onClick={() => navigate(`/products?category=${c.key}`)}>
              <div className="cat-icon">{c.icon}</div>
              <div className="cat-label">{c.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Products */}
        {featured.length > 0 && (
          <>
            <div className="section-header">
              <h2 className="section-title">Featured Products</h2>
              <Link to="/products"><span className="text-green" style={{ fontSize: '.88rem', fontWeight: 600 }}>See all →</span></Link>
            </div>
            <div className="products-grid">
              {featured.map(p => (
                <div key={p._id} className="card product-card">
                  <div className="product-img-wrap">
                    <img src={p.image} alt={p.name} className="product-img" onClick={() => navigate(`/products/${p._id}`)} />
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                  </div>
                  <div className="product-body">
                    <div className="product-category">{p.category}</div>
                    <div className="product-name">{p.name}</div>
                    <div className="product-desc">{p.description?.substring(0, 65)}...</div>
                    <div className="product-footer">
                      <span className="product-price">${p.price?.toFixed(2)}</span>
                      <button className="btn btn-primary btn-sm" onClick={() => addToCart(p)} disabled={!p.inStock}>
                        {p.inStock ? '+ Add' : 'Out of Stock'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Value props */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '1.2rem', marginTop: '3rem' }}>
          {[
            { icon: '🌿', title: '100% Natural',    desc: 'Only clean, natural ingredients — no artificial additives.' },
            { icon: '🚚', title: 'Fast Delivery',   desc: 'Fresh products delivered to your door within 24 hours.' },
            { icon: '♻️', title: 'Eco Packaging',   desc: 'Sustainable, recyclable packaging for a greener tomorrow.' },
            { icon: '⭐', title: 'Quality Assured', desc: 'Every product is quality-checked before it ships.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card card-pad" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '.6rem' }}>{icon}</div>
              <div style={{ fontWeight: 700, marginBottom: '.4rem' }}>{title}</div>
              <div style={{ fontSize: '.83rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
