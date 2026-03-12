import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Container from '../common/Container';
import Button from '../common/Button';
import Icon from '../shared/Icon';

function Header({ content, brand }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="site-header">
      <Container>
        <div className="header-main">
          <Link to="/" className="logo-wrap" onClick={() => setOpen(false)}>
            <img src={brand.logo} alt={brand.name} className="brand-logo" />
            <div className="brand-copy">
              <strong>{brand.name}</strong>
              <span>{brand.tagline}</span>
            </div>
          </Link>

          <nav className="desktop-nav">
            {content.nav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a href={`tel:${content.phone}`} className="phone-link" aria-label="Call us">
              <Icon name="Phone" className="icon-18" />
            </a>
            <Button as={Link} to={content.cta.to} variant="ghost">
              {content.cta.label}
            </Button>
            <button
              className={open ? 'menu-btn is-open' : 'menu-btn'}
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav id="mobile-nav" className={open ? 'mobile-nav is-open' : 'mobile-nav'}>
          {content.nav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}

export default Header;
