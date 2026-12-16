import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';
import { formatNaira, formatDate } from '../lib/format.js';

export default function Admin() {
  const [enquiries, setEnquiries] = useState([]);
  const [sales, setSales] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/enquiries?limit=20').then((r) => setEnquiries(r.data || [])).catch((e) => setError(e.message));
    apiFetch('/api/admin/sales?limit=20').then((r) => setSales(r.data || [])).catch(() => {});
  }, []);

  const updateEnquiry = async (id, status) => {
    try {
      await apiFetch(`/api/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="container page">
      <h1>Admin dashboard</h1>
      {error ? <p className="error">{error}</p> : null}

      <h2>Recent enquiries</h2>
      <table className="table">
        <thead><tr><th>Name</th><th>Service</th><th>Status</th><th>Created</th><th>Action</th></tr></thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e.id}>
              <td>{e.name}<br /><span className="muted">{e.email}</span></td>
              <td>{e.service}</td>
              <td><span className="chip">{e.status}</span></td>
              <td>{formatDate(e.created_at)}</td>
              <td>
                <select value={e.status} onChange={(ev) => updateEnquiry(e.id, ev.target.value)}>
                  {['submitted', 'reviewing', 'quoted', 'closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Recent sales</h2>
      <table className="table">
        <thead><tr><th>Buyer</th><th>Amount</th><th>Referral</th><th>Date</th></tr></thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>{s.buyer_name || 'Unknown'}</td>
              <td>{formatNaira(s.amount)}</td>
              <td>{s.referral || 'nts_computers'}</td>
              <td>{formatDate(s.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {sales.length === 0 ? <p className="muted">No sales recorded yet.</p> : null}
    </div>
  );
}
