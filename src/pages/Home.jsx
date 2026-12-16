import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';
import { formatNaira } from '../lib/format.js';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    apiFetch('/api/categories').then((r) => setCategories(r.data || [])).catch(() => {});
    apiFetch('/api/products?limit=8').then((r) => setProducts(r.data || [])).catch(() => {});
  }, []);

  return (
    <div className="container page">
      <section className="hero">
        <img src="/nts-computers.png" alt="NTS Computers" className="hero-logo" />
        <h1>NTS Computers</h1>
        <p>Starlink, solar installation, servers, networking, laptops and IT services — priced in NGN.</p>
        <div className="hero-actions">
          <Link to="/products" className="btn">Browse catalogue</Link>
          <Link to="/enquiry" className="btn btn-outline">Request a quote</Link>
        </div>
      </section>

      <section>
        <h2>Categories</h2>
        <div className="grid categories">
          {categories.map((c) => (
            <Link key={c.id} to={`/products?category=${c.slug}`} className="card cat-card">
              <h3>{c.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Services</h2>
        <div className="grid categories">
          <Link to="/enquiry" className="card cat-card">
            <img src="/images/solar-installation.svg" alt="Solar installation" className="service-img" />
            <h3>Solar Installation</h3>
          </Link>
          <Link to="/enquiry" className="card cat-card">
            <img src="/images/starlink-dish.svg" alt="Starlink installation" className="service-img" />
            <h3>Starlink Installation</h3>
          </Link>
        </div>
      </section>

      <section>
        <h2>Featured products</h2>
        {products.length === 0 ? (
          <p className="muted">The catalogue is empty right now. Check back soon.</p>
        ) : (
          <div className="grid products">
            {products.map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="card product-card">
                <img src={p.image_url || '/images/starlink-dish.svg'} alt={p.name} className="product-img" />
                <h3>{p.name}</h3>
                <p className="muted">{p.categories?.name}</p>
                <p className="price">{formatNaira(p.price)}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
