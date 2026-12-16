import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';

export default function InvestorPortal() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/investor/overview')
      .then((r) => setData(r.data))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="container page"><p className="error">{error}</p></div>;
  if (!data) return <div className="container page"><p>Loading…</p></div>;

  const deposits = data.deposits?.total ?? data.trust_total ?? 0;
  const funded = data.funded_purchase_orders ?? data.allocated_to_vendors ?? 0;

  return (
    <div className="container page">
      <h1>Investor portal</h1>
      <div className="grid stats">
        <div className="card stat"><span className="muted">Deposits</span><strong>{formatNaira(deposits)}</strong></div>
        <div className="card stat"><span className="muted">Funded purchase orders</span><strong>{formatNaira(funded)}</strong></div>
      </div>
      {Array.isArray(data.allocations) && data.allocations.length ? (
        <>
          <h2>Allocations</h2>
          <table className="table">
            <thead><tr><th>Vendor</th><th>Amount</th></tr></thead>
            <tbody>
              {data.allocations.map((a) => (
                <tr key={a.id}><td>{a.vendor_name || a.vendor_id?.slice(0, 8)}</td><td>{formatNaira(a.amount)}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
    </div>
  );
}
