import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import DataState from '../../components/DataState.jsx';

export default function AdminCampaigns() {
  const { data, error, loading } = useApi('/api/explee/campaigns?limit=50');
  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Explee campaigns</h2>
      <AdminNav />
      <DataState loading={loading} error={error} empty>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Name</th><th>Status</th><th>Budget</th></tr></thead>
            <tbody>
              {(data || []).map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.status}</td>
                  <td>{c.daily_budget_usd ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </div>
  );
}
