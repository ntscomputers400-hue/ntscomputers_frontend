import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1 });
  const [search, setSearch] = useState(params.get('search') || '');
  const [error, setError] = useState('');

  const category = params.get('category') || '';
  const page = Number(params.get('page') || 1);

  useEffect(() => {
    apiFetch('/api/categories').then((r) => setCategories(r.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (category) qs.set('category', category);
    if (search) qs.set('search', search);
    qs.set('page', page);
    qs.set('limit', 12);
    setError('');
    apiFetch(`/api/products?${qs.toString()}`)
      .then((r) => {
        setProducts(r.data || []);
        setMeta(r.meta || { page: 1, pages: 1 });
      })
      .catch((e) => setError(e.message));
  }, [category, search, page]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next);
  };

  return (
    <div className="container page">
      <h1>Catalogue</h1>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {error ? <p className="error">{error}</p> : null}

      {products.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="grid products">
          {products.map((p) => (
            <Link key={p.id} to={`/products/${p.id}`} className="card product-card">
              <img src={p.image_url || '/images/starlink-dish.svg'} alt={p.name} className="product-img" />
              <h3>{p.name}</h3>
              <p className="muted">{p.categories?.name}</p>
              <p className="price">{formatNaira(p.price)}</p>
              <p className="muted">{p.stock_quantity > 0 ? `${p.stock_quantity} in stock` : 'Out of stock'}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="pager">
        <button type="button" disabled={page <= 1} onClick={() => update('page', String(page - 1))}>Previous</button>
        <span>Page {meta.page} of {meta.pages || 1}</span>
        <button type="button" disabled={page >= (meta.pages || 1)} onClick={() => update('page', String(page + 1))}>Next</button>
      </div>
    </div>
  );
}
