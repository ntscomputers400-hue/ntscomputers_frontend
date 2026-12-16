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
    <div className="container page narrow">
      <h1>Create account</h1>
      <form className="form card" onSubmit={submit}>
        <label>Full name<input value={form.full_name} onChange={set('full_name')} required /></label>
        <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
        <label>Phone<input value={form.phone} onChange={set('phone')} /></label>
        <label>Password<input type="password" value={form.password} onChange={set('password')} required minLength={8} /></label>
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="success">{notice}</p> : null}
        <button type="submit" className="btn">Create account</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Sign in</Link></p>
    </div>
  );
}
