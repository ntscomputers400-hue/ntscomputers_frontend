import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';

export default function AdminPush() {
  const { data, error, loading } = useApi('/api/admin/push/public-key');
  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Web Push</h2>
      <AdminNav />
      {loading ? <p className="muted">Loading…</p> : error ? <p className="error">{error}</p> : (
        <p className="muted">VAPID public key: <code>{data ? (data.public_key || data.vapid_public_key) : '—'}</code></p>
      )}
    </div>
  );
}
