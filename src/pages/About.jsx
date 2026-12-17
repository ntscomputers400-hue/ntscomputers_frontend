export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">ABOUT NTS</p>
          <h1>Your technology partner, not just a vendor.</h1>
          <p>NTS Computers helps homes, businesses, schools and organisations choose, deploy and use technology with confidence.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">WHO WE ARE</p>
            <h2>From connectivity to the gear on your desk.</h2>
          </div>
          <div>
            <p className="lead">We are an IT consulting and technology company built around the essentials: dependable connectivity, capable equipment, and services that make work easier.</p>
            <p>That means we start with the outcome you need, then bring the pieces together: internet, solar power, devices, cabling, security, cloud services and support.</p>
            <div className="audience-grid">
              <div><span>01</span><h3>Homes</h3><p>Reliable internet, solar backup and smart-home setup.</p></div>
              <div><span>02</span><h3>Businesses</h3><p>Managed IT, identity, devices and infrastructure.</p></div>
              <div><span>03</span><h3>Schools</h3><p>Printing, connectivity and device programmes.</p></div>
              <div><span>04</span><h3>Organisations</h3><p>Procurement, deployment and ongoing support.</p></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
