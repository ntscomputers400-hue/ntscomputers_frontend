import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';

export default function VendorPortal() {
  const [me, setMe] = useState(null);
  const [products, setProducts] = useState([]);
  const [pos, setPos] = useState([]);
  const [error, setError] = useState('');
  const [newProduct, setNewProduct] = useState({ name: '', unit_price: '' });

  const load = () => {
    apiFetch('/api/vendor/me').then((r) => setMe(r.data)).catch((e) => setError(e.message));
    apiFetch('/api/vendor/products').then((r) => setProducts(r.data || [])).catch(() => {});
    apiFetch('/api/vendor/purchase-orders').then((r) => setPos(r.data || [])).catch(() => {});
  };

  useEffect(load, []);

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/vendor/products', {
        method: 'POST',
        body: JSON.stringify({ name: newProduct.name, unit_price: Number(newProduct.unit_price), is_active: true }),
      });
      setNewProduct({ name: '', unit_price: '' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (error && !me) return <div className="container page"><p className="error">{error}</p></div>;

  return (
    <div className="container page">
      <h1>Vendor portal</h1>
      {me ? (
        <div className="card">
          <p><strong>{me.vendor?.business_name || 'Supplier'}</strong> · {me.vendor?.kind} · {me.vendor?.segment}</p>
          <p>NTS account: {me.account_number}</p>
          <p>Allocation: <strong>{formatNaira(me.allocation?.amount || 0)}</strong></p>
        </div>
      ) : null}

      <h2>My products</h2>
      <form className="form inline card" onSubmit={addProduct}>
        <input placeholder="Product name" value={newProduct.name}
          onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))} required />
        <input type="number" placeholder="Unit price (NGN)" value={newProduct.unit_price}
          onChange={(e) => setNewProduct((p) => ({ ...p, unit_price: e.target.value }))} required />
        <button type="submit" className="btn">Add</button>
      </form>
      <table className="table">
        <thead><tr><th>Name</th><th>Unit price</th><th>Active</th></tr></thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}><td>{p.name}</td><td>{formatNaira(p.unit_price)}</td><td>{p.is_active ? 'Yes' : 'No'}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>Purchase orders</h2>
      <table className="table">
        <thead><tr><th>Reference</th><th>Status</th><th>Total</th></tr></thead>
        <tbody>
          {pos.map((po) => (
            <tr key={po.id}><td>{po.reference || po.id.slice(0, 8)}</td><td>{po.status}</td><td>{formatNaira(po.total_amount || 0)}</td></tr>
          ))}
        </tbody>
      </table>

      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}
