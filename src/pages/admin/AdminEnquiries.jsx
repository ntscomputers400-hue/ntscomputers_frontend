import { useState } from 'react';
import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { apiFetch } from '../../lib/api.js';
import { formatDate } from '../../lib/format.js';

const statuses = ['submitted', 'reviewing', 'quoted', 'closed'];

export default function AdminEnquiries() {
  const [filter, setFilter] = useState('');
  const path = `/api/enquiries?limit=50${filter ? `&status=${filter}` : ''}`;
  const { data, error, loading, reload } = useApi(path);
  const [msg, setMsg] = useState('');

  const update = async (id, patch) => {
    try {
      await apiFetch(`/api/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
      reload();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Enquiries</h2>
      <AdminNav />
      <div className="toolbar">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {msg ? <p className="error">{msg}</p> : null}
      {loading ? <p className="muted">Loading…</p> : error ? <p className="error">{error}</p> : (
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Name</th><th>Service</th><th>Message</th><th>Status</th><th>Created</th></tr></thead>
            <tbody>
              {(data || []).map((e) => (
                <tr key={e.id}>
                  <td>{e.name}<br /><span className="muted">{e.email}</span></td>
                  <td>{e.service}</td>
                  <td className="clamp">{e.message}</td>
                  <td>
                    <select value={e.status} onChange={(ev) => update(e.id, { status: ev.target.value })}>
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{formatDate(e.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
