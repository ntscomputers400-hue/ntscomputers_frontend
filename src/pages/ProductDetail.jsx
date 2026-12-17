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
    apiFetch(`/api/products/${id}`).then((r) => setProduct(r.data)).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container section"><p className="error">{error}</p></div>;
  if (!product) return <div className="container section"><p className="muted">Loading…</p></div>;

  const inStock = product.stock_quantity > 0;

  return (
    <>
      <section className="detail-hero">
        <div className="container detail-hero-grid">
          <div>
            <p className="eyebrow">{product.categories?.name || 'PRODUCT'}</p>
            <h1>{product.name}</h1>
            <p>{product.description || 'Available on enquiry. Availability and pricing are confirmed per enquiry.'}</p>
            <div className="button-row">
              <button className="button button-blue" disabled={!inStock} onClick={() => { add(product, qty); navigate('/cart'); }}>
                Add to cart ↗
              </button>
              <Link className="button button-outline" to="/enquiry">Request a quote</Link>
            </div>
          </div>
          <div className="detail-number" aria-hidden="true"><span>{product.name?.charAt(0) || 'P'}</span></div>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <p className="eyebrow">DETAILS</p>
            <h2>{formatNaira(product.price)}</h2>
          </div>
          <div>
            <p className="lead">{product.description || 'No description provided.'}</p>
            <div className="point-list">
              <div><span>SKU</span><strong>{product.sku || '—'}</strong></div>
              <div><span>Category</span><strong>{product.categories?.name || '—'}</strong></div>
              <div><span>Stock</span><strong>{inStock ? `${product.stock_quantity} in stock` : 'Out of stock'}</strong></div>
            </div>
            <label className="qty-label">
              Quantity
              <input type="number" min="1" max={product.stock_quantity || 1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} />
            </label>
          </div>
        </div>
      </section>
    </>
  );
}
