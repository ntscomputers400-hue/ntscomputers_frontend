import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira, formatDate } from '../lib/format.js';

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/invoices?limit=50')
      .then((r) => setInvoices(r.data || []))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="container page">
      <h1>Invoices</h1>
      {error ? <p className="error">{error}</p> : null}
      {invoices.length === 0 ? <p className="muted">No invoices yet.</p> : (
        <table className="table">
          <thead><tr><th>Number</th><th>Status</th><th>Amount due</th><th>Issued</th><th /></tr></thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td>{inv.invoice_number}</td>
                <td><span className="chip">{inv.status}</span></td>
                <td>{formatNaira(inv.amount_due)}</td>
                <td>{formatDate(inv.issued_at)}</td>
                <td><Link to={`/invoices/${inv.id}`}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
