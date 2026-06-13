import { useNavigate } from 'react-router-dom';

const CATEGORY_EMOJI = {
  Laptops: '💻',
  Smartphones: '📱',
  Accessories: '🎧',
};

function StockBadge({ stock }) {
  if (stock === 0) return <span className="stock-badge out-of-stock">Out of Stock</span>;
  if (stock <= 5) return <span className="stock-badge low-stock">Only {stock} left</span>;
  return <span className="stock-badge in-stock">In Stock</span>;
}

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const emoji = CATEGORY_EMOJI[product.category_name] || '📦';

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product.id}`)}>
      {product.image_url ? (
        <img className="product-card-img" src={product.image_url} alt={product.name} />
      ) : (
        <div className="product-card-img-placeholder">{emoji}</div>
      )}
      <div className="product-card-body">
        <div className="product-card-category">{product.category_name}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-brand">{product.brand}</div>
        <StockBadge stock={product.stock} />
        <div className="product-card-footer" style={{ marginTop: '0.75rem' }}>
          <div className="product-price">₹{Number(product.price).toLocaleString('en-IN')}</div>
          <div className="product-rating">⭐ {product.rating}</div>
        </div>
      </div>
    </div>
  );
}
