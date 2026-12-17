import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (!email) return setError('Enter your email address.');
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">NTS ACCOUNTS</p>
          <h1>Forgot password.</h1>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="section-title">
              <p className="eyebrow">PASSWORD RESET</p>
              <h2>Reset your password.</h2>
              <p>Enter your email and we will send a reset link.</p>
            </div>
            <div className="contact-item"><span>Email</span><a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a></div>
          </div>
          <div className="contact-form">
            {sent ? (
              <p className="success">If an account exists for that email, a reset link has been sent.</p>
            ) : (
              <form onSubmit={submit}>
                <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                {error ? <p className="error">{error}</p> : null}
                <button className="button button-blue" type="submit">Send reset link</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <p className="container muted">Remembered it? <Link to="/login">Sign in</Link></p>
    </>
  );
}
