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
        <div className="container nav-wrap">
          <Link className="brand" to="/">
            <img src="/nts-computers.png" alt="NTS Computers" />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/enquiry">Enquiry</NavLink>
            {profile?.role === 'vendor' || profile?.role === 'supplier' ? <NavLink to="/vendor">Vendor</NavLink> : null}
            {profile?.role === 'investor' ? <NavLink to="/investor">Investor</NavLink> : null}
            {['staff', 'admin'].includes(profile?.role) ? <NavLink to="/admin">Admin</NavLink> : null}
            <Link className="nav-cta" to="/login">Sign in <span>↗</span></Link>
          </nav>
          <button className="menu-button" aria-expanded="false" aria-label="Toggle navigation">≡</button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <img className="footer-logo" src="/nts-computers.png" alt="NTS Computers" />
            <p className="footer-slogan">Get the net. Get it set.<br />Get the gear.</p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/enquiry">Enquiry</Link>
            <Link to="/account">Account</Link>
          </div>
          <div>
            <p className="footer-label">Services</p>
            <Link to="/services/starlink-connectivity">Starlink &amp; Connectivity</Link>
            <Link to="/services/entra-id">Microsoft Entra ID</Link>
            <Link to="/services/intune">Microsoft Intune</Link>
            <Link to="/services/papercut">PaperCut Print Management</Link>
          </div>
          <div>
            <p className="footer-label">Talk to NTS</p>
            <a href="tel:+2349091202365">+234-909-120-2365</a>
            <a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a>
            <span>Global Installation</span>
            {session ? <button className="link-button" onClick={logout}>Sign out</button> : <Link to="/login">Sign in</Link>}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 NTS Computers. All rights reserved.</span>
          <span>Command Your Connection. Choose NTS.</span>
        </div>
      </footer>
    </>
  );
}
