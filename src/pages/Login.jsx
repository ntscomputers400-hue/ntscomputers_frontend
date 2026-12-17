import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!signIn) return setError('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    const { error: err } = await signIn(email, password);
    if (err) return setError(err.message);
    navigate(location.state?.from || '/');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">NTS ACCOUNTS</p>
          <h1>Sign in.</h1>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="section-title">
              <p className="eyebrow">SIGN IN</p>
              <h2>Welcome back.</h2>
              <p>Sign in to manage orders, products and account settings.</p>
            </div>
            <div className="contact-item"><span>Need help?</span><a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
            {error ? <p className="error">{error}</p> : null}
            <button className="button button-blue" type="submit">Sign in</button>
          </form>
        </div>
      </section>
      <p className="container muted">No account? <Link to="/register">Create one</Link> · <Link to="/forgot-password">Forgot password?</Link></p>
    </>
  );
}
