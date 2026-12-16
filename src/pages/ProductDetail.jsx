import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    setProduct(null);
    apiFetch(`/api/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container page"><p className="error">{error}</p></div>;
  if (!product) return <div className="container page"><p>Loading…</p></div>;

  const inStock = product.stock_quantity > 0;

  return (
    <div className="container page">
      <Link to="/products" className="muted">← Back to catalogue</Link>
      <div className="detail">
        <div>
          <img src={product.image_url || '/images/starlink-dish.svg'} alt={product.name} className="detail-image" />
          <h1>{product.name}</h1>
          <p className="muted">{product.categories?.name} · SKU {product.sku || '—'}</p>
          <p className="price big">{formatNaira(product.price)}</p>
          <p>{product.description || 'No description provided.'}</p>
        </div>
        <aside className="card buy-box">
          <p>{inStock ? `${product.stock_quantity} in stock` : 'Out of stock'}</p>
          <label>
            Quantity
            <input
              type="number"
              min="1"
              max={product.stock_quantity || 1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            />
          </label>
          <button
            type="button"
            className="btn"
            disabled={!inStock}
            onClick={() => { add(product, qty); navigate('/cart'); }}
          >
            Add to cart
          </button>
        </aside>
      </div>
    </div>
  );
}
