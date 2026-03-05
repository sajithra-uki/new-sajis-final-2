import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id }                    = useParams();
  const [product, setProduct]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [added, setAdded]         = useState(false);
  const { addToCart }             = useCart();
  const navigate                  = useNavigate();

  useEffect(() => {
    api.getProduct(id)
      .then(setProduct)
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (loading) return <div className="page loading">Loading...</div>;
  if (!product) return null;

  return (
    <div className="page">
      <button className="btn btn-secondary btn-sm mb-2" onClick={() => navigate('/products')}>
        ← Back to Shop
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'start' }}>
        {/* Image */}
        <div style={{ position: 'relative' }}>
          <img src={product.image} alt={product.name}
            style={{ width: '100%', borderRadius: 'var(--radius-lg)', maxHeight: 380, objectFit: 'cover' }} />
          {product.badge && (
            <span style={{
              position: 'absolute', top: 14, left: 14,
              background: 'var(--accent)', color: '#fff',
              padding: '.3rem .8rem', borderRadius: 20, fontSize: '.8rem', fontWeight: 700
            }}>{product.badge}</span>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="product-category mb-1">{product.category}</div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '.5rem' }}>{product.name}</h1>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: '1.2rem' }}>{product.description}</p>

          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--green)', marginBottom: '1rem' }}>
            ${product.price?.toFixed(2)}
          </div>

          <div style={{ fontSize: '.85rem', fontWeight: 600, marginBottom: '1.2rem',
            color: product.inStock ? 'var(--green)' : 'var(--red)' }}>
            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </div>

          {/* Nutrition */}
          {(product.calories > 0 || product.protein > 0) && (
            <>
              <h3 style={{ fontWeight: 700, marginBottom: '.6rem' }}>Nutrition (per serving)</h3>
              <div className="nutrition-grid">
                {[
                  { label: 'Calories', value: product.calories   },
                  { label: 'Protein',  value: `${product.protein}g` },
                ].map(({ label, value }) => (
                  <div key={label} className="nutrition-cell">
                    <div className="nutrition-value">{value}</div>
                    <div className="nutrition-label">{label}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Vitamins */}
          {product.vitamins?.length > 0 && (
            <div style={{ margin: '1rem 0' }}>
              <strong style={{ fontSize: '.85rem', display: 'block', marginBottom: '.4rem' }}>Key Nutrients</strong>
              {product.vitamins.map(v => <span key={v} className="tag">{v}</span>)}
            </div>
          )}

          <button
            className="btn btn-primary btn-lg"
            onClick={handleAdd}
            disabled={!product.inStock}
            style={{ width: '100%', marginTop: '1.2rem' }}
          >
            {added ? '✓ Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
