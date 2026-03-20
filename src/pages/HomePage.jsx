import { Link } from 'react-router-dom';
import { useRef } from 'react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Seo from '../components/common/Seo';
import Icon from '../components/shared/Icon';
import ProductCard from '../components/cards/ProductCard';
import IconBox from '../components/cards/IconBox';
import useGsapReveal from '../hooks/useGsapReveal';

function HomePage({ content, products }) {
  const ref = useRef(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <Seo
        title="Bharat Industries Steel Manufacturer and Fabrication Company"
        description="Bharat Industries is a steel manufacturer delivering stainless steel components, fabrication solutions, industrial parts, and precision engineering support for automotive, construction, and process industries."
        keywords="Bharat Industries, steel manufacturer, steel fabrication company, stainless steel components, industrial steel products, precision engineering company, steel industry supplier"
        path="/"
        image={content.hero.image}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Bharat Industries',
          url: window.location.origin,
          logo: `${window.location.origin}/logo.png`,
          description:
            'Bharat Industries manufactures stainless steel components, fabrication systems, industrial steel products, and precision engineering solutions.',
          keywords:
            'Bharat Industries, steel manufacturer, stainless steel components, industrial steel products, fabrication solutions',
          industry: 'Steel industry',
          makesOffer: {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Stainless steel components, industrial steel products, fabrication assemblies',
            },
          },
        }}
      />

      <section className="hero-full">
        <img src={content.hero.image} alt="Industrial Factory" className="hero-bg" />
        <div className="hero-overlay" />
        <Container className="hero-content">
          <h1 data-reveal>{content.hero.title}</h1>
          <p data-reveal>{content.hero.description}</p>
          <div className="hero-actions" data-reveal>
            <Button as={Link} to={content.hero.primaryCta.to} variant="ghost" className="hero-primary-btn">
              {content.hero.primaryCta.label}
            </Button>
            <Button as={Link} to={content.hero.secondaryCta.to} className="btn-outline-light hero-secondary-btn">
              {content.hero.secondaryCta.label}
            </Button>
          </div>
        </Container>
        <div className="hero-scroll"><Icon name="ChevronDown" className="icon-32" /></div>
      </section>

      <section className="trust-strip">
        <Container className="trust-grid">
          {content.trust.map((item) => (
            <article key={item.title} data-reveal>
              <Icon name={item.icon} className="icon-40 accent" />
              <p>{item.title}</p>
              <small>{item.subtitle}</small>
            </article>
          ))}
        </Container>
      </section>

      <section className="about-preview section-soft">
        <Container className="two-col">
          <img src={content.about.image} alt="Manufacturing Facility" className="rounded-image" data-reveal />
          <div>
            <h2 data-reveal>{content.about.title}</h2>
            <p data-reveal>{content.about.description}</p>
            <ul className="feature-list">
              {content.about.features.map((item) => (
                <li key={item.title} data-reveal>
                  <Icon name="CheckCircle2" className="icon-22 accent" />
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button as={Link} to="/about">Learn More</Button>
          </div>
        </Container>
      </section>

      <section className="section-white">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Our Product Range</h2>
            <p>Comprehensive industrial solutions designed for precision, durability, and performance.</p>
          </div>
          <div className="cards-grid products-grid">
            {products.slice(0, 3).map((product) => <ProductCard key={product.id} {...product} />)}
          </div>
          <div className="center" data-reveal>
            <Button as={Link} to="/products" className="btn-outline">View All Products</Button>
          </div>
        </Container>
      </section>

      <section className="section-dark">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Why Choose Us</h2>
            <p>Industry-leading expertise and commitment to excellence.</p>
          </div>
          <div className="cards-grid four">
            {content.why.map((item) => <IconBox key={item.title} {...item} variant="dark" />)}
          </div>
        </Container>
      </section>

      <section className="section-white">
        <Container>
          <div className="section-head" data-reveal>
            <h2>Industries We Serve</h2>
            <p>Providing specialized solutions across multiple sectors.</p>
          </div>
          <div className="industry-icons">
            {content.industries.map((industry) => (
              <article key={industry.name} data-reveal>
                <div><Icon name={industry.icon} className="icon-40" /></div>
                <p>{industry.name}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="cta-orange">
        <Container className="center" data-reveal>
          <h2>Need Custom Industrial Solutions?</h2>
          <p>Our engineering team is ready to discuss your specific requirements.</p>
          <Button as={Link} to="/contact" className="btn-outline-light">Request Custom Quote</Button>
        </Container>
      </section>
    </div>
  );
}

export default HomePage;
