import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories } from '../services/api';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const activeCategory = searchParams.get('category') || '';
  const activeSearch = searchParams.get('search') || '';

  useEffect(() => {
    getCategories().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activeCategory) params.category = activeCategory;
    if (activeSearch) params.search = activeSearch;

    getProducts(params)
      .then(res => setProducts(res.data.results || res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [activeCategory, activeSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const p = {};
    if (search.trim()) p.search = search.trim();
    if (activeCategory) p.category = activeCategory;
    setSearchParams(p);
  };

  const setCategory = (slug) => {
    const p = {};
    if (slug) p.category = slug;
    if (activeSearch) p.search = activeSearch;
    setSearchParams(p);
  };

  return (
    <div className="page-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          All Products
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          {products.length} product{products.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search products..."
          style={{
            flex: 1, padding: '0.75rem 1rem', border: '1.5px solid var(--border)',
            borderRadius: '8px', fontSize: '0.95rem', background: 'white',
          }}
        />
        <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}>
          Search
        </button>
      </form>

      {/* Category filters */}
      <div className="filters-bar">
        <button className={`filter-chip ${!activeCategory ? 'active' : ''}`} onClick={() => setCategory('')}>
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat.slug}
            className={`filter-chip ${activeCategory === cat.slug ? 'active' : ''}`}
            onClick={() => setCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-spinner">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try a different search or category</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
