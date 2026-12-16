import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, roles }) {
  const { session, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="container page"><p>Checking session…</p></div>;
  if (!session) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (roles && profile && !roles.includes(profile.role)) {
    return (
      <div className="container page">
        <h1>Not permitted</h1>
        <p>Your account role ({profile.role}) cannot view this page.</p>
      </div>
    );
  }
  return children;
}
