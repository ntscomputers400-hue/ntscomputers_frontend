import { useState } from 'react';
import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { apiFetch } from '../../lib/api.js';
import { formatNaira, formatDate } from '../../lib/format.js';

export default function AdminTrust() {
  const summary = useApi('/api/trust/summary');
  const deposits = useApi('/api/trust/deposits?limit=50');
  const [form, setForm] = useState({ investor_id: '', amount: '', reference: '' });
  const [msg, setMsg] = useState('');

  const record = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/trust/deposits', {
        method: 'POST',
        body: JSON.stringify({ investor_id: form.investor_id, amount: Number(form.amount), reference: form.reference || undefined }),
      });
      setForm({ investor_id: '', amount: '', reference: '' });
      setMsg('Deposit recorded.');
      summary.reload();
      deposits.reload();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Trust &amp; allocations</h2>
      <AdminNav />
      <div className="services-grid">
        <div className="service-card"><h3>Summary</h3><p>{summary.error || (summary.data ? JSON.stringify(summary.data, null, 2) : 'Loading…')}</p></div>
      </div>

      <h3>Record investor deposit</h3>
      <form className="contact-form" onSubmit={record}>
        <label>Investor ID<input value={form.investor_id} onChange={(e) => setForm({ ...form, investor_id: e.target.value })} required /></label>
        <label>Amount (NGN)<input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></label>
        <label>Reference<input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} /></label>
        <button className="button button-blue" type="submit">Record deposit</button>
      </form>
      {msg ? <p className="muted">{msg}</p> : null}

      <h3>Deposits</h3>
      {deposits.loading ? <p className="muted">Loading…</p> : deposits.error ? <p className="error">{deposits.error}</p> : (
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Investor</th><th>Amount</th><th>Reference</th><th>Date</th></tr></thead>
            <tbody>
              {(deposits.data || []).map((d) => (
                <tr key={d.id}>
                  <td>{d.investor_id}</td>
                  <td>{formatNaira(d.amount)}</td>
                  <td>{d.reference || '—'}</td>
                  <td>{formatDate(d.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
