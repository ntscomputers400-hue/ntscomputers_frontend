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
      .then((r) => { setProducts(r.data || []); setMeta(r.meta || { page: 1, pages: 1 }); })
      .catch((e) => setError(e.message));
  }, [category, search, page]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next);
  };

  return (
    <div className="container section">
      <div className="section-title">
        <p className="eyebrow">CATALOGUE</p>
        <h2>Equipment &amp; gear.</h2>
        <p>Availability and pricing are confirmed per enquiry.</p>
      </div>
      <div className="toolbar">
        <input type="search" placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      {error ? <p className="error">{error}</p> : null}
      {products.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="catalogue-grid">
          {products.map((p) => (
            <Link key={p.id} to={`/products/${p.id}`} className="catalogue-card">
              <div className="catalogue-art">
                <span>{p.categories?.name || 'NTS'}</span>
                <b>{p.name?.charAt(0) || 'P'}</b>
              </div>
              <p className="eyebrow">{p.categories?.name}</p>
              <h3>{p.name}</h3>
              <p>{p.description || 'Available on enquiry.'}</p>
              <span className="text-link">{formatNaira(p.price)} ↗</span>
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
