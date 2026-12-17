import { Link, useParams } from 'react-router-dom';
import { services } from '../data/services.js';
import NotFound from './NotFound.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound />;

  return (
    <>
      <section className="detail-hero">
        <div className="container detail-hero-grid">
          <div>
            <p className="eyebrow">SERVICE</p>
            <h1>{service.title}</h1>
            <img src={service.slug === 'solar-installation' ? '/images/solar-installation.svg' : '/images/starlink-dish.svg'} alt={service.title} className="detail-image" />
            <p>{service.body}</p>
            <Link className="button button-red" to="/contact">Talk to NTS <span>↗</span></Link>
          </div>
          <div className="detail-number" aria-hidden="true"><span>{service.icon}</span></div>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <p className="eyebrow">HOW WE HELP</p>
            <h2>Practical, end to end.</h2>
          </div>
          <div>
            <p className="lead">{service.summary}</p>
            <div className="point-list">
              <div><span>01</span><strong>Assess what you have and what you need</strong></div>
              <div><span>02</span><strong>Design the right solution for your site</strong></div>
              <div><span>03</span><strong>Install, configure and hand over</strong></div>
              <div><span>04</span><strong>Support after the job is done</strong></div>
            </div>
            <Link className="text-link" to="/enquiry">Request a quote <b>↗</b></Link>
          </div>
        </div>
      </section>
    </>
  );
}
