import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct(id)
      .then(res => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner page-container">Loading...</div>;

  if (!product) return (
    <div className="page-container empty-state">
      <div className="empty-state-icon">😕</div>
      <h3>Product not found</h3>
      <button className="btn-primary" onClick={() => navigate('/products')}>Back to Products</button>
    </div>
  );

  const stockStatus = product.stock === 0 ? 'out-of-stock' : product.stock <= 5 ? 'low-stock' : 'in-stock';
  const stockText = product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left` : `${product.stock} in stock`;

  return (
    <div className="page-container">
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', color: 'var(--text-muted)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}
      >
        ← Back
      </button>

      <div className="product-detail">
        {/* Image */}
        <div>
          {product.image_url ? (
            <img className="product-detail-img" src={product.image_url} alt={product.name} />
          ) : (
            <div style={{ height: 380, background: 'var(--primary-light)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
              📦
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            {product.category.name}
          </div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, marginBottom: '0.3rem' }}>{product.name}</h1>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>by {product.brand}</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--warning)', fontWeight: 600 }}>⭐ {product.rating}/5</span>
            <span className={`stock-badge ${stockStatus}`}>{stockText}</span>
          </div>

          <div className="product-detail-price">₹{Number(product.price).toLocaleString('en-IN')}</div>

          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          {/* Specs */}
          {Object.keys(product.specs).length > 0 && (
            <>
              <h3 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Specifications</h3>
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <tr key={key}>
                      <td>{key}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button className="btn-primary">🛒 Add to Cart</button>
            <button className="btn-secondary" onClick={() => navigate('/chat')}>
              🤖 Ask AI About This
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
