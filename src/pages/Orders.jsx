import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira, formatDate } from '../lib/format.js';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/orders?limit=50')
      .then((r) => setOrders(r.data || []))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="container page">
      <h1>Orders</h1>
      {error ? <p className="error">{error}</p> : null}
      {orders.length === 0 ? <p className="muted">No orders yet.</p> : (
        <table className="table">
          <thead><tr><th>Reference</th><th>Status</th><th>Total</th><th>Created</th><th /></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.paystack_reference || o.id.slice(0, 8)}</td>
                <td><span className="chip">{o.status}</span></td>
                <td>{formatNaira(o.total_amount)}</td>
                <td>{formatDate(o.created_at)}</td>
                <td><Link to={`/orders/${o.id}`}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
