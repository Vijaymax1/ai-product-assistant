import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then(res => setFeatured(res.data))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div className="page-container">
      {/* Hero */}
      <div className="hero">
        <h1>Find Your Perfect Tech Product</h1>
        <p>Powered by AI — get personalized recommendations instantly</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search laptops, phones, accessories..."
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {/* Quick categories */}
      <div className="section-header">
        <h2 className="section-title">Browse Categories</h2>
      </div>
      <div className="filters-bar" style={{ marginBottom: '2.5rem' }}>
        {[
          { label: '💻 Laptops', slug: 'laptops' },
          { label: '📱 Smartphones', slug: 'smartphones' },
          { label: '🎧 Accessories', slug: 'accessories' },
        ].map(cat => (
          <button
            key={cat.slug}
            className="filter-chip"
            onClick={() => navigate(`/products?category=${cat.slug}`)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Featured */}
      <div className="section-header">
        <h2 className="section-title">⭐ Top Rated Products</h2>
        <span className="section-link" onClick={() => navigate('/products')}>View all →</span>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading products...</div>
      ) : featured.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3>No products yet</h3>
          <p>Run <code>python manage.py seed_data</code> to load sample products</p>
        </div>
      ) : (
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {/* AI CTA */}
      <div style={{
        margin: '3rem 0',
        background: 'linear-gradient(135deg, #6c63ff 0%, #a78bfa 100%)',
        borderRadius: '16px',
        padding: '2.5rem',
        textAlign: 'center',
        color: 'white',
      }}>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '0.75rem' }}>
          🤖 Not sure what to buy?
        </h2>
        <p style={{ opacity: 0.9, marginBottom: '1.5rem' }}>
          Ask our AI assistant for personalized recommendations based on your needs and budget.
        </p>
        <button className="btn-primary" style={{ background: 'white', color: '#6c63ff' }}
          onClick={() => navigate('/chat')}>
          Chat with AI Assistant →
        </button>
      </div>
    </div>
  );
}
