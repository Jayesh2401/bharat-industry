import { Link } from 'react-router-dom';
import Container from '../common/Container';
import Icon from '../shared/Icon';

function Footer({ content, brand }) {
  return (
    <footer className="site-footer dark-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo-wrap">
              <img src={brand.logo} alt={brand.name} className="brand-logo" />
              <div className="brand-copy">
                <strong>{brand.name}</strong>
                <span>{brand.tagline}</span>
              </div>
            </Link>
            <p>{content.summary}</p>
          </div>

          {content.columns.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? <Link to={link.to}>{link.label}</Link> : <a href={link.href}>{link.label}</a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4>Contact Info</h4>
            <ul className="contact-list">
              <li>
                <Icon name="MapPin" className="icon-18" />
                <span>{content.contact.address}</span>
              </li>
              <li>
                <Icon name="Phone" className="icon-18" />
                <a href={`tel:${content.contact.phone}`}>{content.contact.phone}</a>
              </li>
              <li>
                <Icon name="Mail" className="icon-18" />
                <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <div className="socials">
            {content.social.map((item) => (
              <a key={item} href="#" aria-label={item}>
                <Icon name={item} className="icon-18" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
