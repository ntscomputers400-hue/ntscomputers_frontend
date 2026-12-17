import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { formatNaira, formatDate } from '../../lib/format.js';
import DataState from '../../components/DataState.jsx';

export default function AdminSales() {
  const { data, error, loading } = useApi('/api/admin/sales?limit=50');

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Sales</h2>
      <AdminNav />
      <DataState loading={loading} error={error} empty>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Buyer</th><th>Amount</th><th>Referral</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {(data || []).map((s) => (
                <tr key={s.id}>
                  <td>{s.buyer_name || 'Unknown'}</td>
                  <td>{formatNaira(s.amount)}</td>
                  <td>{s.referral || 'nts_computers'}</td>
                  <td>{s.status || '—'}</td>
                  <td>{formatDate(s.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </div>
  );
}
