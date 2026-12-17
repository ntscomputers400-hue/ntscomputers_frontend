import { NavLink } from 'react-router-dom';

const links = [
  ['/admin', 'Overview'],
  ['/admin/products', 'Products'],
  ['/admin/enquiries', 'Enquiries'],
  ['/admin/vendors', 'Vendors'],
  ['/admin/trust', 'Trust'],
  ['/admin/bank', 'Bank'],
  ['/admin/purchase-orders', 'Purchase orders'],
  ['/admin/sales', 'Sales'],
  ['/admin/campaigns', 'Campaigns'],
  ['/admin/settings/push', 'Web Push'],
];

export default function AdminNav() {
  return (
    <nav className="admin-nav" aria-label="Admin sections">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} end={to === '/admin'}>{label}</NavLink>
      ))}
    </nav>
  );
}
