import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../utils/api';
import { useCart } from '../context/CartContext';

const CATS = ['All','vegetables','fruits','proteins','grains','eggs','dairy','breakfast','citrus','snacks'];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [sp]                    = useSearchParams();
  const [category, setCategory] = useState(sp.get('category') || 'All');
  const { addToCart }           = useCart();
  const navigate                = useNavigate();

  useEffect(() => {
    setLoading(true);
    api.getProducts()
      .then(all => {
        let filtered = all;
        if (category !== 'All') filtered = filtered.filter(p => p.category?.toLowerCase() === category.toLowerCase());
        if (search.trim()) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        setProducts(filtered);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="page">
      <h1 className="page-title">🛒 Shop All Products</h1>

      <div className="search-row">
        <input
          className="search-input"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-bar">
        {CATS.map(c => (
          <button
            key={c}
            className={`filter-chip ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c === 'All' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Loading products...</p>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try a different search or category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(p => (
            <div key={p._id} className="card product-card">
              <div className="product-img-wrap">
                <img
                  src={p.image}
                  alt={p.name}
                  className="product-img"
                  onClick={() => navigate(`/products/${p._id}`)}
                />
                {p.badge && <span className="product-badge">{p.badge}</span>}
              </div>
              <div className="product-body">
                <div className="product-category">{p.category}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-desc">{p.description?.substring(0, 65)}...</div>
                <div className="product-footer">
                  <span className="product-price">${p.price?.toFixed(2)}</span>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addToCart(p)}
                    disabled={!p.inStock}
                  >
                    {p.inStock ? '+ Add' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
