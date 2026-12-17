import { useState } from 'react';
import { useApi } from '../../lib/useApi.js';
import { apiFetch } from '../../lib/api.js';

export default function VendorStock() {
  const { data, error, loading, reload } = useApi('/api/vendor/stock?limit=50');
  const [link, setLink] = useState('');
  const [msg, setMsg] = useState('');

  const saveLink = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/vendor/stock-link', { method: 'PATCH', body: JSON.stringify({ stock_url: link }) });
      setMsg('Stock link saved.');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="container section">
      <p className="eyebrow">VENDOR</p>
      <h2>Distributor stock</h2>
      <form className="contact-form" onSubmit={saveLink}>
        <label>Live stock URL<input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" /></label>
        <button className="button button-blue" type="submit">Save link</button>
      </form>
      {msg ? <p className="muted">{msg}</p> : null}
      {loading ? <p className="muted">Loading…</p> : error ? <p className="error">{error}</p> : (
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
            <tbody>
              {(data || []).map((s) => (
                <tr key={s.id}><td>{s.name || s.item_name}</td><td>{s.quantity}</td><td>{s.price ?? '—'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
