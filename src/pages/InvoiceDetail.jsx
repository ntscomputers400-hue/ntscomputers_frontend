import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira, formatDate } from '../lib/format.js';

export default function InvoiceDetail() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch(`/api/invoices/${id}`)
      .then((r) => setInvoice(r.data))
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="container page"><p className="error">{error}</p></div>;
  if (!invoice) return <div className="container page"><p>Loading…</p></div>;

  return (
    <div className="container page">
      <Link to="/invoices" className="muted">← Invoices</Link>
      <h1>Invoice {invoice.invoice_number}</h1>
      <p>Status: <span className="chip">{invoice.status}</span> · Amount due: <strong>{formatNaira(invoice.amount_due)}</strong></p>
      <p className="muted">Issued {formatDate(invoice.issued_at)}{invoice.due_at ? ` · Due ${formatDate(invoice.due_at)}` : ''}</p>

      {invoice.orders?.order_items?.length ? (
        <table className="table">
          <thead><tr><th>Product</th><th>Qty</th><th>Unit price</th></tr></thead>
          <tbody>
            {invoice.orders.order_items.map((it) => (
              <tr key={it.id}>
                <td>{it.product_name}</td>
                <td>{it.quantity}</td>
                <td>{formatNaira(it.unit_price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}
