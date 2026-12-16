import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Checkout() {
  const { items, clear } = useCart();
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    full_name: profile?.full_name || '',
    phone: profile?.phone || '',
    email: profile?.email || '',
    address: '',
    city: '',
    state: '',
    country: 'Nigeria',
    postal_code: '',
  });
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const set = (k) => (e) => setAddress((a) => ({ ...a, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await apiFetch('/api/orders/checkout', {
        method: 'POST',
        body: JSON.stringify({
          items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
          shipping_address: address,
          referral: 'nts_computers',
          notes: notes || undefined,
        }),
      });
      clear();
      // Hand off to Paystack; it returns to /payment/callback afterwards.
      window.location.href = res.data.payment.authorization_url;
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  if (items.length === 0) return <div className="container page"><p>Your cart is empty.</p></div>;

  return (
    <div className="container page narrow">
      <h1>Checkout</h1>
      <p className="muted">Order total: <strong>{formatNaira(total)}</strong> (recalculated by the server)</p>
      <form className="form card" onSubmit={submit}>
        <label>Full name<input value={address.full_name} onChange={set('full_name')} required /></label>
        <label>Phone<input value={address.phone} onChange={set('phone')} /></label>
        <label>Email<input type="email" value={address.email} onChange={set('email')} required /></label>
        <label>Address<input value={address.address} onChange={set('address')} required /></label>
        <label>City<input value={address.city} onChange={set('city')} required /></label>
        <label>State<input value={address.state} onChange={set('state')} required /></label>
        <label>Country<input value={address.country} onChange={set('country')} required /></label>
        <label>Postal code<input value={address.postal_code} onChange={set('postal_code')} /></label>
        <label>Notes<textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} /></label>
        {error ? <p className="error">{error}</p> : null}
        <button type="submit" className="btn" disabled={busy}>{busy ? 'Redirecting…' : 'Pay with Paystack'}</button>
      </form>
      <button type="button" className="link-button" onClick={() => navigate('/cart')}>Back to cart</button>
    </div>
  );
}
