import AdminNav from '../../components/AdminNav.jsx';
import { useState } from 'react';
import { useApi } from '../../lib/useApi.js';
import { apiFetch } from '../../lib/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatNaira } from '../../lib/format.js';

const blank = { name: '', price: '', stock_quantity: 0, sku: '', description: '' };

export default function AdminProducts() {
  const { profile } = useAuth();
  const { data, error, loading, reload } = useApi('/api/products?limit=100&is_active=all');
  const [form, setForm] = useState(blank);
  const [msg, setMsg] = useState('');

  const create = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await apiFetch('/api/products', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price),
          stock_quantity: Number(form.stock_quantity),
          sku: form.sku || undefined,
          description: form.description || undefined,
        }),
      });
      setForm(blank);
      setMsg('Product created.');
      reload();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const adjust = async (product) => {
    const qty = window.prompt(`New stock quantity for ${product.name}`, product.stock_quantity);
    if (qty === null) return;
    try {
      await apiFetch(`/api/products/${product.id}/stock`, {
        method: 'PATCH',
        body: JSON.stringify({ stock_quantity: Number(qty) }),
      });
      reload();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const remove = async (product) => {
    if (!window.confirm(`Soft-delete ${product.name}?`)) return;
    try {
      await apiFetch(`/api/products/${product.id}`, { method: 'DELETE' });
      reload();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Products</h2>
      <AdminNav />

      <form className="contact-form" onSubmit={create}>
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
        <label>Price (NGN)<input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
        <label>Stock<input type="number" value={form.stock_quantity} onChange={(e) => setForm({ ...form, stock_quantity: e.target.value })} /></label>
        <label>SKU<input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} /></label>
        <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <button className="button button-blue" type="submit">Create product</button>
      </form>

      {msg ? <p className={msg === 'Product created.' ? 'success' : 'error'}>{msg}</p> : null}
      {loading ? <p className="muted">Loading…</p> : error ? <p className="error">{error}</p> : (
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Name</th><th>SKU</th><th>Price</th><th>Stock</th><th>Active</th><th /></tr></thead>
            <tbody>
              {(data || []).map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.sku || '—'}</td>
                  <td>{formatNaira(p.price)}</td>
                  <td>{p.stock_quantity}</td>
                  <td>{p.is_active ? 'Yes' : 'No'}</td>
                  <td className="row-actions">
                    <button className="text-link" onClick={() => adjust(p)}>Stock</button>
                    {profile?.role === 'admin' ? <button className="text-link danger" onClick={() => remove(p)}>Delete</button> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
