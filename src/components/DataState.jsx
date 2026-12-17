export default function DataState({ loading, error, empty, children }) {
  if (loading) return <p className="muted">Loading…</p>;
  if (error) return <p className="error">{error}</p>;
  if (empty) return <p className="muted">Nothing here yet.</p>;
  return children;
}
