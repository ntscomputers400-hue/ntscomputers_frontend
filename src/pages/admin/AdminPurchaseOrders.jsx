import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { formatNaira, formatDate } from '../../lib/format.js';
import DataState from '../../components/DataState.jsx';

export default function AdminPurchaseOrders() {
  const { data, error, loading } = useApi('/api/purchase-orders?limit=50');

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Purchase orders</h2>
      <AdminNav />
      <DataState loading={loading} error={error} empty>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Reference</th><th>Status</th><th>Total</th><th>Created</th></tr></thead>
            <tbody>
              {(data || []).map((p) => (
                <tr key={p.id}>
                  <td>{p.reference || p.id.slice(0, 8)}</td>
                  <td>{p.status}</td>
                  <td>{formatNaira(p.total_amount || 0)}</td>
                  <td>{formatDate(p.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </div>
  );
}
