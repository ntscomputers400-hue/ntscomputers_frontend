import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!signUp) return setError('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    const { error: err } = await signUp(form.email, form.password, {
      full_name: form.full_name,
      phone: form.phone,
    });
    if (err) return setError(err.message);
    setNotice('Account created. Check your email if confirmation is required, then sign in.');
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">NTS ACCOUNTS</p>
          <h1>Create account.</h1>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="section-title">
              <p className="eyebrow">GET STARTED</p>
              <h2>Join NTS.</h2>
              <p>Create an account to place orders, track equipment and reach our team.</p>
            </div>
            <div className="contact-item"><span>Questions?</span><a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Full name<input value={form.full_name} onChange={set('full_name')} required /></label>
            <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
            <label>Phone<input value={form.phone} onChange={set('phone')} /></label>
            <label>Password<input type="password" value={form.password} onChange={set('password')} required minLength={8} /></label>
            {error ? <p className="error">{error}</p> : null}
            {notice ? <p className="success">{notice}</p> : null}
            <button className="button button-blue" type="submit">Create account</button>
          </form>
        </div>
      </section>
      <p className="container muted">Already have an account? <Link to="/login">Sign in</Link></p>
    </>
  );
}
