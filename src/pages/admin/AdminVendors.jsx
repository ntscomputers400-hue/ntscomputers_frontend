import AdminNav from '../../components/AdminNav.jsx';
import { useApi } from '../../lib/useApi.js';
import { formatNaira } from '../../lib/format.js';

export default function AdminVendors() {
  const { data, error, loading } = useApi('/api/vendors?limit=100');

  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Vendors</h2>
      <AdminNav />
      {loading ? <p className="muted">Loading…</p> : error ? <p className="error">{error}</p> : (
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Business</th><th>Kind</th><th>Segment</th><th>Account</th><th>Bank</th></tr></thead>
            <tbody>
              {(data || []).map((v) => (
                <tr key={v.id}>
                  <td>{v.business_name}</td>
                  <td>{v.kind}</td>
                  <td>{v.segment}</td>
                  <td>{v.account_number}</td>
                  <td>{v.bank_name}<br /><span className="muted">{v.bank_account_number}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
