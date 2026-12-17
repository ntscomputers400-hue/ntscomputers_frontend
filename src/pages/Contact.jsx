import Enquiry from './Enquiry.jsx';

export default function Contact() {
  return (
    <div className="container section">
      <div className="contact-grid">
        <div className="contact-details">
          <div className="section-title">
            <p className="eyebrow">CONTACT NTS</p>
            <h2>Start a conversation.</h2>
            <p>Tell us what you need and we will follow up with a quote.</p>
          </div>
          <div className="contact-item"><span>Phone</span><a href="tel:+2349091202365">+234-909-120-2365</a></div>
          <div className="contact-item"><span>Email</span><a href="mailto:ntscomputers400@gmail.com">ntscomputers400@gmail.com</a></div>
          <div className="contact-item"><span>Coverage</span><strong>Global Installation</strong></div>
        </div>
        <div>
          <Enquiry />
        </div>
      </div>
    </div>
  );
}
