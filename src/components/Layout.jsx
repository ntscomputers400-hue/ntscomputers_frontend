import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Layout() {
  const { session, profile, signOut } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const logout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <img src="/nts-computers.png" alt="NTS Computers" className="brand-logo" />
            <span>NTS Computers</span>
          </Link>
          <nav className="nav">
            <NavLink to="/products">Catalogue</NavLink>
            <NavLink to="/enquiry">Enquiry</NavLink>
            {profile?.role === 'vendor' || profile?.role === 'supplier' ? (
              <NavLink to="/vendor">Vendor</NavLink>
            ) : null}
            {profile?.role === 'investor' ? <NavLink to="/investor">Investor</NavLink> : null}
            {['staff', 'admin'].includes(profile?.role) ? (
              <NavLink to="/admin">Admin</NavLink>
            ) : null}
            <NavLink to="/cart" className="cart-link">
              Cart{count ? <span className="badge">{count}</span> : null}
            </NavLink>
            {session ? (
              <>
                <NavLink to="/account">Account</NavLink>
                <button type="button" className="link-button" onClick={logout}>
                  Sign out
                </button>
              </>
            ) : (
              <NavLink to="/login">Sign in</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <img src="/nts-computers.png" alt="NTS Computers" className="footer-logo" />
          <p>NTS Computers · Starlink, servers, networking and IT services.</p>
          <p className="muted">All prices in Nigerian Naira (NGN).</p>
        </div>
      </footer>
    </>
  );
}
