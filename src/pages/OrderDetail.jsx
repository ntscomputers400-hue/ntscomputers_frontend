import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira, formatDate } from '../lib/format.js';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const load = () =>
    apiFetch(`/api/orders/${id}`).then((r) => setOrder(r.data)).catch((e) => setError(e.message));

  useEffect(() => { load(); }, [id]);

  const cancel = async () => {
    try {
      await apiFetch(`/api/orders/${id}/cancel`, { method: 'PATCH' });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (error) return <div className="container page"><p className="error">{error}</p></div>;
  if (!order) return <div className="container page"><p>Loading…</p></div>;

  return (
    <div className="container page">
      <Link to="/orders" className="muted">← Orders</Link>
      <h1>Order {order.paystack_reference || order.id.slice(0, 8)}</h1>
      <p>Status: <span className="chip">{order.status}</span> · Total: <strong>{formatNaira(order.total_amount)}</strong></p>
      <p className="muted">Created {formatDate(order.created_at)}{order.paid_at ? ` · Paid ${formatDate(order.paid_at)}` : ''}</p>

      {order.order_items?.length ? (
        <table className="table">
          <thead><tr><th>Product</th><th>SKU</th><th>Qty</th><th>Unit price</th></tr></thead>
          <tbody>
            {order.order_items.map((it) => (
              <tr key={it.id}>
                <td>{it.product_name}</td>
                <td>{it.sku}</td>
                <td>{it.quantity}</td>
                <td>{formatNaira(it.unit_price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}

      <div className="card">
        <h2>Shipping</h2>
        <pre className="pre">{JSON.stringify(order.shipping_address, null, 2)}</pre>
        {order.notes ? <p>Notes: {order.notes}</p> : null}
      </div>

      {order.status === 'pending' ? (
        <button type="button" className="btn btn-outline" onClick={cancel}>Cancel order</button>
      ) : null}
    </div>
  );
}
