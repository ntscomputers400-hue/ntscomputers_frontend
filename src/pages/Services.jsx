import { Link } from 'react-router-dom';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <div className="container section">
      <div className="section-title">
        <p className="eyebrow">OUR SERVICES</p>
        <h2>What NTS can do for you.</h2>
        <p>Connectivity, solar installation, cloud identity, device management, print, data and AI services.</p>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <Link key={s.slug} className="service-card" to={`/services/${s.slug}`}>
            <div className="card-top">
              <span className="service-icon">{s.icon}</span>
              <span className="card-number">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <img src={s.slug === 'solar-installation' ? '/images/solar-installation.svg' : '/images/starlink-dish.svg'} alt={s.title} className="service-img" />
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
            <span className="text-link">Explore service <b>↗</b></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
