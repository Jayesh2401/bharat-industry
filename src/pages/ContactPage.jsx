import { useRef } from 'react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Seo from '../components/common/Seo';
import Icon from '../components/shared/Icon';
import useGsapReveal from '../hooks/useGsapReveal';

function ContactPage() {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Contact Bharat Industry"
        description="Contact Bharat Industry for stainless steel work, industrial steel tools, fabrication requirements, custom components, and manufacturing quotes."
        keywords="contact Bharat Industry, stainless steel work quote, industrial steel tools enquiry, fabrication quotation, manufacturing contact"
        path="/contact"
      />

      <section className="page-hero blue small">
        <Container>
          <h1>Contact Us</h1>
          <p>Get in touch with our team for inquiries, quotes, or support.</p>
        </Container>
      </section>

      <section className="section-white">
        <Container className="two-col contact-layout">
          <form className="contact-form" data-reveal>
            <h2>Send Us a Message</h2>
            <div className="input-grid">
              <input placeholder="Full Name *" required />
              <input placeholder="Company Name" />
            </div>
            <div className="input-grid">
              <input type="email" placeholder="Email Address *" required />
              <input type="tel" placeholder="Phone Number" />
            </div>
            <input placeholder="Subject *" required />
            <textarea placeholder="Tell us about your requirements..." rows="6" required />
            <Button variant="ghost">Send Message</Button>
          </form>

          <div className="contact-info" data-reveal>
            <h2>Contact Information</h2>
            <div className="info-list">
              <p><Icon name="MapPin" className="icon-20 accent" /> 123 Industrial Ave, Manufacturing District</p>
              <p><Icon name="Phone" className="icon-20 accent" /> +1 (234) 567-8900</p>
              <p><Icon name="Mail" className="icon-20 accent" /> info@industrial.com</p>
              <p><Icon name="Clock" className="icon-20 accent" /> Mon-Fri: 8:00 AM - 6:00 PM</p>
            </div>
            <div className="map-placeholder">Map Integration (Google Maps)</div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default ContactPage;
