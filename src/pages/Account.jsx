import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { formatNaira } from '../lib/format.js';

export default function Account() {
  const { profile } = useAuth();
  if (!profile) return <div className="container page"><p>Loading account…</p></div>;

  return (
    <div className="container page">
      <h1>My account</h1>
      <div className="card">
        <p><strong>{profile.full_name || 'Unnamed'}</strong></p>
        <p className="muted">{profile.email} · {profile.phone || 'no phone'}</p>
        <p>Role: <span className="chip">{profile.role}</span></p>
      </div>

      <div className="grid links">
        <Link className="card" to="/orders">Orders</Link>
        <Link className="card" to="/invoices">Invoices</Link>
        {profile.vendor ? <Link className="card" to="/vendor">Vendor portal</Link> : null}
        {profile.investor ? <Link className="card" to="/investor">Investor portal</Link> : null}
      </div>

      {profile.vendor ? (
        <div className="card">
          <h2>Vendor</h2>
          <p>{profile.vendor.business_name} · {profile.vendor.segment}</p>
          <p>Allocation: <strong>{formatNaira(profile.allocation?.amount || 0)}</strong></p>
        </div>
      ) : null}

      {profile.investor ? (
        <div className="card">
          <h2>Investor</h2>
          <p>Trust total: {formatNaira(profile.trust_total || 0)}</p>
          <p>Allocated to vendors: {formatNaira(profile.allocated_to_vendors || 0)}</p>
          <p>Unallocated: {formatNaira(profile.unallocated || 0)}</p>
        </div>
      ) : null}
    </div>
  );
}
