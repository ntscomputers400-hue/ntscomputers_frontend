import { useState } from 'react';
import { apiFetch } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const SERVICES = [
  ['starlink_connectivity', 'Starlink connectivity'],
  ['entra_id', 'Microsoft Entra ID'],
  ['intune', 'Intune'],
  ['papercut', 'PaperCut'],
  ['equipment', 'Equipment'],
  ['other', 'Other'],
];

export default function Enquiry() {
  const { profile } = useAuth();
  const [form, setForm] = useState({
    name: profile?.full_name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    service: 'equipment',
    category_slug: '',
    message: '',
  });
  const [status, setStatus] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const payload = { ...form };
    if (!payload.category_slug) delete payload.category_slug;
    try {
      await apiFetch('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) });
      setStatus({ type: 'ok', message: 'Enquiry sent. Our team will follow up with a quote.' });
      setForm((f) => ({ ...f, message: '' }));
    } catch (err) {
      setStatus({ type: 'err', message: err.message });
    }
  };

  return (
    <div className="container section">
      <div className="contact-grid">
        <div className="contact-details">
          <div className="section-title">
            <p className="eyebrow">ENQUIRY</p>
            <h2>Tell us what you need.</h2>
            <p>NTS follows up with a quote tailored to your site.</p>
          </div>
          <div className="contact-item"><span>Phone</span><a href="tel:+2349091202365">+234-909-120-2365</a></div>
          <div className="contact-item"><span>Email</span><a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a></div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Name<input value={form.name} onChange={set('name')} required maxLength={120} /></label>
          <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
          <label>Phone<input value={form.phone} onChange={set('phone')} maxLength={30} /></label>
          <label>
            Service
            <select value={form.service} onChange={set('service')}>
              {SERVICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          {form.service === 'equipment' ? (
            <label>
              Equipment category (optional)
              <select value={form.category_slug} onChange={set('category_slug')}>
                <option value="">Any</option>
                <option value="starlink-equipment">Starlink equipment</option>
                <option value="routers-switches">Routers &amp; switches</option>
                <option value="cat6-cabling">Cat6 cabling</option>
                <option value="laptops-desktops">Laptops &amp; desktops</option>
                <option value="servers">Servers</option>
                <option value="cctv-smart-home">CCTV &amp; smart home</option>
                <option value="smart-home-automation">Smart-home automation</option>
              </select>
            </label>
          ) : null}
          <label>Message<textarea rows={6} value={form.message} onChange={set('message')} required maxLength={4000} /></label>
          {status ? <p className={status.type === 'ok' ? 'success' : 'error'}>{status.message}</p> : null}
          <button className="button button-blue" type="submit">Send enquiry</button>
        </form>
      </div>
    </div>
  );
}
