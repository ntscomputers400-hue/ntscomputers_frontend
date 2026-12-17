import AdminNav from '../../components/AdminNav.jsx';
import { apiFetch } from '../../lib/api.js';

export default function AdminBank() {
  const confirm = async (kind) => {
    try {
      await apiFetch('/api/bank/confirm-credit', { method: 'POST', body: JSON.stringify({ account_number: 'ACC-1' }) });
      await apiFetch('/api/bank/confirm-debit', { method: 'POST', body: JSON.stringify({ account_number: 'ACC-2' }) });
      alert('Bank events recorded.');
    } catch (e) {
      alert(e.message);
    }
  };
  return (
    <div className="container section">
      <p className="eyebrow">ADMIN</p>
      <h2>Bank confirm</h2>
      <AdminNav />
      <p className="muted">Record a bank credit and a bank debit.</p>
      <button className="button button-blue" onClick={() => confirm('credit')}>Confirm credit</button>
      <button className="button button-blue" onClick={() => confirm('debit')}>Confirm debit</button>
    </div>
  );
}
