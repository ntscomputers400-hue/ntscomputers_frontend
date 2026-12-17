import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { formatDate } from '../../lib/format.js';

export default function AdminDashboard() {
  const { profile } = useAuth();
  const enquiries = useApi('/api/enquiries?limit=5');
  const sales = useApi('/api/admin/sales?limit=5');
  const trust = useApi('/api/trust/summary');

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Welcome, {profile?.full_name || 'operator'}.</h2>
      <AdminNav />

      <div className="services-grid">
        <div className="service-card">
          <h3>Trust summary</h3>
          <p>{trust.data ? `Total deposits: ${trust.data.total_deposits ?? '—'}` : trust.error || 'Loading…'}</p>
        </div>
        <div className="service-card">
          <h3>Recent enquiries</h3>
          {enquiries.data?.length ? (
            <ul className="plain-list">
              {enquiries.data.map((e) => <li key={e.id}>{e.name} · {e.service} · {formatDate(e.created_at)}</li>)}
            </ul>
          ) : <p>{enquiries.error || 'None yet.'}</p>}
        </div>
        <div className="service-card">
          <h3>Recent sales</h3>
          {sales.data?.length ? (
            <ul className="plain-list">
              {sales.data.map((s) => <li key={s.id}>{s.buyer_name || 'Unknown'} · {s.amount}</li>)}
            </ul>
          ) : <p>{sales.error || 'None yet.'}</p>}
        </div>
      </div>
    </div>
  );
}
