import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">NTS COMPUTERS / TECHNOLOGY PARTNER</p>
            <h1>Technology that keeps you <em>connected.</em></h1>
            <p className="hero-text">From connectivity and equipment to business IT services, NTS helps you choose, set up, and use technology with more confidence.</p>
            <div className="button-row">
              <Link className="button button-blue" to="/services">Explore our services <span>↗</span></Link>
              <Link className="button button-outline" to="/contact">Contact NTS</Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract NTS technology graphic">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-panel">
              <span>01</span>
              <strong>CONNECT</strong>
              <small>Infrastructure / Access / Insight</small>
            </div>
            <div className="hero-accent"></div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-items">
          <span>Connectivity</span><i></i>
          <span>IT equipment</span><i></i>
          <span>Infrastructure</span><i></i>
          <span>Business services</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>The right technology, made practical.</h2>
            <p>NTS is an IT consulting and technology company focused on the essentials: dependable connectivity, capable equipment, and services that make work easier.</p>
          </div>
          <div className="services-grid">
            <Link className="service-card" to="/services/starlink-connectivity">
              <div className="card-top"><span className="service-icon">⌁</span><span className="card-number">01</span></div>
              <h3>Starlink &amp; Connectivity</h3>
              <p>Connectivity, installation guidance, and the equipment to get your home or organisation online.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
            <Link className="service-card" to="/services/entra-id">
              <div className="card-top"><span className="service-icon">◈</span><span className="card-number">02</span></div>
              <h3>Microsoft Entra ID</h3>
              <p>Identity and access foundations that help people sign in securely and work with confidence.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
            <Link className="service-card" to="/services/intune">
              <div className="card-top"><span className="service-icon">▣</span><span className="card-number">03</span></div>
              <h3>Microsoft Intune</h3>
              <p>A clearer approach to managing devices, apps, and configurations across your organisation.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
            <Link className="service-card" to="/services/papercut">
              <div className="card-top"><span className="service-icon">▤</span><span className="card-number">04</span></div>
              <h3>PaperCut Print Management</h3>
              <p>Bring visibility, control, and smarter workflows to workplace and school printing.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
            <Link className="service-card" to="/services/datara">
              <div className="card-top"><span className="service-icon">⌘</span><span className="card-number">05</span></div>
              <h3>Datara — Data Wrangling</h3>
              <p>Clean and prepare raw datasets so they are more consistent and useful for analysis.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
            <Link className="service-card" to="/services/fionaai">
              <div className="card-top"><span className="service-icon">✦</span><span className="card-number">06</span></div>
              <h3>FionaAi — AI Services</h3>
              <p>Explore the FionaAi product ecosystem and its confirmed AI-led use cases.</p>
              <span className="text-link">Explore service <b>↗</b></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="dark-section">
        <div className="container split-grid">
          <div>
            <div className="section-title light">
              <p className="eyebrow">WHY NTS</p>
              <h2>A clear route from need to solution.</h2>
              <p>Think of NTS as your one-stop tech command post. We help you make informed choices, then bring the pieces together.</p>
            </div>
          </div>
          <div className="commitments">
            <div><span>01</span><h3>Matched to your requirements</h3><p>We start with the outcome you need, not a one-size-fits-all product list.</p></div>
            <div><span>02</span><h3>From internet to gear</h3><p>Connectivity, devices, cabling, security, and services in one conversation.</p></div>
            <div><span>03</span><h3>Support that feels human</h3><p>Practical guidance for homes, growing businesses, schools, and organisations.</p></div>
          </div>
        </div>
      </section>

      <section className="section products-preview">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-title">
              <p className="eyebrow">EQUIPMENT &amp; GEAR</p>
              <h2>Built around the way you work.</h2>
              <p>Explore the technology categories NTS can help you source and set up. Availability and pricing are confirmed per enquiry.</p>
            </div>
            <Link className="text-link" to="/products">View catalogue <b>↗</b></Link>
          </div>
          <div className="product-list">
            <Link className="product-tile" to="/products"><span>01</span><strong>Starlink equipment</strong><b>↗</b></Link>
            <Link className="product-tile" to="/products"><span>02</span><strong>Routers &amp; switches</strong><b>↗</b></Link>
            <Link className="product-tile" to="/products"><span>03</span><strong>Cat6 cabling</strong><b>↗</b></Link>
            <Link className="product-tile" to="/products"><span>04</span><strong>Laptops &amp; desktops</strong><b>↗</b></Link>
            <Link className="product-tile" to="/products"><span>05</span><strong>Servers</strong><b>↗</b></Link>
            <Link className="product-tile" to="/products"><span>06</span><strong>CCTV &amp; smart home</strong><b>↗</b></Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">START WITH A CONVERSATION</p>
            <h2>Have a technology requirement?</h2>
          </div>
          <Link className="button button-red" to="/contact">Talk to NTS <span>↗</span></Link>
        </div>
      </section>
    </>
  );
}
